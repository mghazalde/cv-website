#!/usr/bin/env python3
"""Turn a JMeter CSV results file (.jtl) into a small JSON summary and append it to a history file.

Usage:
  python3 scripts/summarize.py --jtl results.jtl --history pub/history.json --latest pub/latest.json
Standard library only.
"""
import argparse
import csv
import datetime
import json
import math
import os

KEEP_RUNS = 90  # about three months of daily runs


def pct(values, p):
    if not values:
        return 0
    s = sorted(values)
    k = max(0, math.ceil(p / 100 * len(s)) - 1)
    return s[k]


def stats(rows):
    el = [int(r["elapsed"]) for r in rows]
    bad = [r for r in rows if r["success"].lower() != "true"]
    return {
        "samples": len(rows),
        "errors": len(bad),
        "avg_ms": round(sum(el) / len(el)) if el else 0,
        "p50_ms": pct(el, 50),
        "p95_ms": pct(el, 95),
        "max_ms": max(el) if el else 0,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--jtl", required=True)
    ap.add_argument("--history", required=True)
    ap.add_argument("--latest", required=True)
    ap.add_argument("--target", default="https://mohamed-ghazal.pages.dev")
    ap.add_argument("--jmeter-version", default="5.6.3")
    a = ap.parse_args()

    with open(a.jtl, newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))
    if not rows:
        raise SystemExit("no samples in results file")

    start = min(int(r["timeStamp"]) for r in rows)
    end = max(int(r["timeStamp"]) + int(r["elapsed"]) for r in rows)
    duration_s = max((end - start) / 1000, 0.001)
    total = stats(rows)
    labels = {}
    for r in rows:
        labels.setdefault(r["label"], []).append(r)

    in_actions = bool(os.environ.get("GITHUB_ACTIONS"))
    repo = os.environ.get("GITHUB_REPOSITORY")
    run_id = os.environ.get("GITHUB_RUN_ID")
    run = {
        "date": datetime.datetime.fromtimestamp(start / 1000, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "target": a.target,
        "tool": "Apache JMeter " + a.jmeter_version,
        "runner": os.environ.get("RUNNER_LABEL", "GitHub Actions" if in_actions else "local machine"),
        "trigger": os.environ.get("GITHUB_EVENT_NAME", "manual"),
        "commit": (os.environ.get("GITHUB_SHA") or "")[:7],
        "run_url": "https://github.com/%s/actions/runs/%s" % (repo, run_id) if repo and run_id else "",
        "duration_s": round(duration_s, 1),
        "throughput_rps": round(len(rows) / duration_s, 1),
        "error_pct": round(100 * total["errors"] / total["samples"], 2),
        **total,
        "labels": {k: stats(v) for k, v in sorted(labels.items())},
    }

    history = []
    if os.path.exists(a.history):
        with open(a.history, encoding="utf-8") as fh:
            history = json.load(fh).get("runs", [])
    history.append(run)
    history = history[-KEEP_RUNS:]
    os.makedirs(os.path.dirname(os.path.abspath(a.history)), exist_ok=True)
    with open(a.history, "w", encoding="utf-8") as fh:
        json.dump({"schema": 1, "runs": history}, fh, indent=1)
    with open(a.latest, "w", encoding="utf-8") as fh:
        json.dump(run, fh, indent=1)
    print(json.dumps({k: run[k] for k in ("date", "samples", "errors", "avg_ms", "p95_ms", "max_ms")}))


if __name__ == "__main__":
    main()
