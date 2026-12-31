[![E2E tests](https://github.com/mghazalde/cv-website/actions/workflows/e2e.yml/badge.svg)](https://mghazalde.github.io/cv-website/latest/)

# cv-website

Source of the interactive CV site for **Mohamed Ghazal**, Senior QA Engineer: <https://mohamed-ghazal.pages.dev>

The repository holds two things:

1. **The site** (`site/`), a static page with a downloadable CV in English and German.
2. **A performance check** (`jmeter/`, `scripts/`, `.github/workflows/`): an Apache JMeter test plan that GitHub Actions runs against the live site every day and on every change. The results are stored in this repo and drawn as charts in the "Performance" section of the site.

Nothing on the page is simulated. If the results cannot be loaded, the Performance section says so instead of showing numbers.

## How it fits together

```
                 push / daily schedule / manual run
                              |
                              v
                  GitHub Actions: jmeter.yml
                              |
          download + verify JMeter  ->  run jmeter/cv-site.jmx against the live site
                              |
                  scripts/summarize.py  (CSV -> JSON summary)
                              |
            commit history.json + latest.json to the "results" branch
                              |
                              v
   https://raw.githubusercontent.com/mghazalde/cv-website/results/history.json
                              |
                              v
        the site fetches this file in the visitor's browser and draws the charts
```

Why a separate `results` branch: the result files change every run. Keeping them off `main` means a run never triggers another run, and the commit history of `main` only has real code changes.

### Repository layout

| Path | What it is |
| --- | --- |
| `site/` | The deployable site: `index.html`, two CV PDFs, `og.png`, `favicon-64.png`. |
| `jmeter/cv-site.jmx` | The JMeter test plan. |
| `scripts/summarize.py` | Turns JMeter's CSV output into `latest.json` and appends to `history.json`. Standard library only. |
| `.github/workflows/jmeter.yml` | Runs the test plan and publishes the results. |
| `.github/workflows/deploy.yml` | Optional deploy to Cloudflare Pages (off by default). |
| `results` branch | `history.json` (last 90 runs) and `latest.json`. Written only by the workflow. |

## The JMeter test plan

`jmeter/cv-site.jmx` simulates a few visitors loading the site:

- 5 requests per visit: home page, CV PDF (EN), CV PDF (DE), link preview image, favicon.
- Defaults: 3 virtual users, 8 loops each, a 4 second ramp-up and a 300 ms pause between requests. That is 120 requests per run, small enough to be polite to a free static host. Change it with `-Jthreads`, `-Jloops`, `-Jramp` or point it at another host with `-Jhost`.
- Each request has two assertions: HTTP status 200, and a response time under 3 seconds. The workflow fails if any request fails.

The summary records, per run: date, tool version, trigger, commit, link to the workflow run, number of requests, errors, average, median, 95th percentile and slowest response time, throughput, and the same numbers per request.

## The workflows

**`jmeter.yml`** runs on a push to `main` that touches the site, the test plan or the scripts, on a daily schedule (05:17 UTC) and on demand (Actions tab, "Run workflow"). It downloads JMeter 5.6.3, checks the SHA-512 of the download, runs the plan, writes the summary and pushes it to the `results` branch. The raw JMeter output and its HTML report are kept for 30 days as the `jmeter-report` artifact.

**`deploy.yml`** deploys `site/` to Cloudflare Pages with Wrangler. It does nothing until you switch it on:

1. Create a Cloudflare API token with the permission *Account, Cloudflare Pages, Edit*.
2. In the repo settings, add the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
3. Add the repository variable `DEPLOY_ENABLED` with the value `true`.

No secret is stored in the repository. The only secret the workflows read is the Cloudflare token, and only in `deploy.yml`.

## Run it on your machine

You need Java 11 or newer and Python 3.

```bash
# 1. get JMeter
curl -fsSLO https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz
tar xzf apache-jmeter-5.6.3.tgz

# 2. run the plan (this sends 120 requests to the live site)
apache-jmeter-5.6.3/bin/jmeter -n -t jmeter/cv-site.jmx \
  -Jjmeter.save.saveservice.output_format=csv -l results.jtl

# 3. summarise
python3 scripts/summarize.py --jtl results.jtl --history out/history.json --latest out/latest.json
```

To look at the site locally: `cd site && python3 -m http.server 8000`, then open <http://localhost:8000>.

## Honest limits

- The numbers are measured **from a GitHub Actions runner**, not from a visitor's device or country. They show that the site is up and fast from one place, not what every visitor sees.
- The test is a light availability and response-time check with a handful of virtual users. It is not a stress test and says nothing about how the host behaves under heavy load.
- A free static host with a CDN will answer most of these requests from cache, so the response times are low by design.
- The first run after a quiet period can be slower (cold connection), which shows up in the slowest-response number.
- The site is a single bundled `index.html`. There is no separate build step in this repo, so the code in `site/` is the code that is live.

## License and content

The CV text, PDFs and images are personal documents. All rights reserved unless stated otherwise. The JMeter plan, the workflows and `scripts/summarize.py` can be reused freely.

## E2E tests

Playwright tests live in `e2e/` (specs tagged `TC-*`, mapped to the regression test cases).
Run locally: `cd e2e && npm ci && npx playwright install chromium && npx playwright test`.
Set `BASE_URL=https://mohamed-ghazal.pages.dev` to test the live site instead of the local `site/` folder.
Allure report: `npx allure generate allure-results -o allure-report && npx allure open allure-report`.

`SKL-08` checks the GitHub and Allure buttons on all 10 paired Toolbox cards in Classic and Interactive, in English and German, on desktop and mobile. The links must have the expected GitHub and GitHub Pages destinations. Both links and any accompanying career buttons must match in width and height, at least 44 CSS pixels tall. The test also checks that the four demo-only cards have no career button. Run it with `npx playwright test 09-project-action-buttons.spec.ts` from `e2e/`.

`PRJ-MIG2` and `STYLE-09` cover the Playwright migration case study: it is the first project card in both views, carries the approved Problem / Work / Tools / Result text in English and German, and its opened paper in Interactive widens and splits the facts into two columns. Run them with `npx playwright test -g "PRJ-MIG2|STYLE-09"` from `e2e/`.

`THEME-07` checks that Interactive Portfolio keeps a manually chosen Light theme on the open page when saving fails and another same-origin frame writes the same key to session storage. It also checks that a real local-storage update from another tab still changes the theme. Run it on desktop and Pixel 7 emulation with `npx playwright test 10-interactive-theme.spec.ts` from `e2e/`. This case does not expect an unsaved choice to survive refresh.

The "Live test" section of the site shows the real spec code next to each in-page check. `site/specs.json` is generated from `e2e/tests` by `node scripts/build-specs.mjs`; run it after changing the mapped specs (the `SPEC-SYNC` spec fails the gate if it is out of date).
