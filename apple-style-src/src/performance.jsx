import React from 'react';
function safeRun(raw){try{const u=new URL(raw);return u.origin==='https://github.com'&&/^\/mghazalde\/cv-website\/actions\/runs\/\d+\/?$/.test(u.pathname)?u.href:''}catch{return ''}}
function number(n){return typeof n==='number'&&Number.isFinite(n)&&n>=0?n:0}
function normalize(json){return {runs:Array.isArray(json?.runs)?json.runs.slice(-30).filter(r=>r&&typeof r.date==='string'&&Number.isFinite(Date.parse(r.date))).map(r=>({date:r.date,avg_ms:number(r.avg_ms),p95_ms:number(r.p95_ms),max_ms:number(r.max_ms),error_pct:number(r.error_pct),samples:number(r.samples),run_url:r.run_url,tool:r.tool,runner:r.runner,target:r.target,labels:Object.fromEntries(Object.entries(r.labels||{}).map(([k,v])=>[k,{avg_ms:number(v?.avg_ms),p95_ms:number(v?.p95_ms)}]))})):[]}}
  var URL_ = "https://raw.githubusercontent.com/mghazalde/cv-website/results/history.json";
  var T = {
    en: {
      kicker: "Performance",
      title: "Load test results, measured with JMeter",
      intro: "A real Apache JMeter test plan runs against the original portfolio in GitHub Actions every day and on every change. The charts below are drawn from the stored results of those runs. Nothing is invented: if no results can be loaded, this section says so.",
      avg: "average", p95: "95th percentile", max: "slowest", err: "errors", req: "requests",
      chart1: "Response time per run (ms)", chart2: "Latest run by request (ms)",
      run: "Run", on: "on", via: "via", target: "Target", view: "View this run on GitHub", src: "Repository",
      note: "Measured from the test runner, not from your device.",
      none: "No JMeter results could be loaded yet.", runs: "runs", dt: "Latest run",
      ms: "ms", avgL: "Average", p95L: "95th percentile"
    },
    de: {
      kicker: "Performance",
      title: "Lasttest-Ergebnisse, gemessen mit JMeter",
      intro: "Ein echter Apache-JMeter-Testplan l\u00e4uft t\u00e4glich und bei jeder \u00c4nderung in GitHub Actions gegen das Original-Portfolio. Die Diagramme zeigen die gespeicherten Ergebnisse dieser L\u00e4ufe. Nichts ist erfunden: Wenn keine Ergebnisse geladen werden k\u00f6nnen, steht das hier.",
      avg: "Durchschnitt", p95: "95. Perzentil", max: "langsamste", err: "Fehler", req: "Anfragen",
      chart1: "Antwortzeit pro Lauf (ms)", chart2: "Letzter Lauf je Anfrage (ms)",
      run: "Lauf", on: "am", via: "\u00fcber", target: "Ziel", view: "Diesen Lauf auf GitHub ansehen", src: "Repository",
      note: "Gemessen vom Test-Runner, nicht von Ihrem Ger\u00e4t.",
      none: "Es konnten noch keine JMeter-Ergebnisse geladen werden.", runs: "L\u00e4ufe", dt: "Letzter Lauf",
      ms: "ms", avgL: "Durchschnitt", p95L: "95. Perzentil"
    }
  };
  var LBL = {
    "Home page": ["Home page", "Startseite"], "CV PDF (EN)": ["CV PDF (EN)", "Lebenslauf PDF (EN)"],
    "CV PDF (DE)": ["CV PDF (DE)", "Lebenslauf PDF (DE)"], "Link preview image": ["Link preview image", "Vorschaubild"],
    "Favicon": ["Favicon", "Favicon"]
  };

  function lang() { return document.querySelector(".cv-root")?.lang === "de" ? "de" : "en"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmtDate(iso, l) {
    try { return new Date(iso).toLocaleString(l === "de" ? "de-DE" : "en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC"; } catch (e) { return iso; }
  }
  function nice(n) { var p = Math.pow(10, Math.floor(Math.log10(n || 1))); var f = n / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }

  function lineChart(runs, t) {
    var W = 640, H = 220, L = 44, R = 12, Tp = 14, B = 26, pw = W - L - R, ph = H - Tp - B;
    var mx = nice(Math.max.apply(null, runs.map(function (r) { return Math.max(r.p95_ms, r.avg_ms); })) * 1.1);
    var X = function (i) { return runs.length === 1 ? L + pw / 2 : L + (pw * i) / (runs.length - 1); };
    var Y = function (v) { return Tp + ph - (v / mx) * ph; };
    var g = "";
    for (var k = 0; k <= 4; k++) {
      var v = (mx * k) / 4, y = Y(v);
      g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" class="cv-pgrid"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" class="cv-pax">' + Math.round(v) + "</text>";
    }
    function path(key) { return runs.map(function (r, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(r[key]).toFixed(1); }).join(" "); }
    function dots(key, cls) {
      return runs.map(function (r, i) {
        return '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(r[key]).toFixed(1) + '" r="3.5" class="' + cls + '"><title>' + esc(fmtDate(r.date, lang()) + ": " + r[key] + " " + t.ms) + "</title></circle>";
      }).join("");
    }
    var nR = runs.length, ix = [];
    [0, Math.round((nR - 1) / 3), Math.round(2 * (nR - 1) / 3), nR - 1].forEach(function (i) { if (ix.indexOf(i) < 0) ix.push(i); });
    var Dk = function (r) { return new Date(r.date).toLocaleDateString("en-GB", { timeZone: "UTC" }); };
    var tm = function (r) { return new Date(r.date).toLocaleTimeString(lang() === "de" ? "de-DE" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }); };
    var dm = function (r) { return new Date(r.date).toLocaleDateString(lang() === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "short", timeZone: "UTC" }); };
    var ticks = ix.map(function (i, k) {
      var r = runs[i], prev = k ? runs[ix[k - 1]] : null;
      var txt = (!prev || Dk(prev) !== Dk(r)) ? dm(r) + " " + tm(r) : tm(r);
      var anchor = i === 0 ? "start" : i === nR - 1 ? "end" : "middle";
      var x = i === 0 ? L : i === nR - 1 ? W - R : X(i);
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + anchor + '" class="cv-pax cv-ptick">' + esc(txt) + "</text>";
    }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t.chart1) + '" class="cv-psvg">' + g +
      (runs.length > 1 ? '<path d="' + path("p95_ms") + '" class="cv-pl2"/><path d="' + path("avg_ms") + '" class="cv-pl1"/>' : "") +
      dots("p95_ms", "cv-pd2") + dots("avg_ms", "cv-pd1") + ticks + "</svg>" +
      '<div class="cv-pleg"><span><i class="cv-k1"></i>' + t.avgL + '</span><span><i class="cv-k2"></i>' + t.p95L + '</span><span class="cv-pmuted">UTC</span></div>';
  }

  function barChart(run, t, l) {
    var names = Object.keys(run.labels || {});
    var mx = nice(Math.max.apply(null, names.map(function (n) { return run.labels[n].p95_ms; })) * 1.1 || 1);
    return '<div class="cv-pbars" role="img" aria-label="' + esc(t.chart2) + '">' + names.map(function (n) {
      var s = run.labels[n], nm = (LBL[n] || [n, n])[l === "de" ? 1 : 0];
      return '<div class="cv-pbar"><span class="cv-pbn">' + esc(nm) + '</span><span class="cv-pbt"><b class="cv-pb2" style="width:' + Math.max(1, (s.p95_ms / mx) * 100).toFixed(1) + '%"></b><b class="cv-pb1" style="width:' + Math.max(1, (s.avg_ms / mx) * 100).toFixed(1) + '%"></b></span><span class="cv-pbv">' + s.avg_ms + " / " + s.p95_ms + " " + t.ms + "</span></div>";
    }).join("") + "</div>";
  }

  function render(root,data,failed) {
    if (!root) return;
    var l = lang(), t = T[l], c = root.querySelector(".cv-pcard");
    root.querySelector(".cv-kicker").textContent = t.kicker;
    root.querySelector(".cv-h2").textContent = t.title;
    if (!data || !data.runs || !data.runs.length) {
      c.innerHTML = '<p class="cv-muted">' + esc(t.intro) + '</p><p class="cv-pnone">' + esc(failed ? t.none : "\u2026") + "</p>";
      return;
    }
    var runs = data.runs.slice(-30), r = runs[runs.length - 1];
    var link = safeRun(r.run_url) ? ' \u00b7 <a class="cv-lnk" href="' + esc(safeRun(r.run_url)) + '" target="_blank" rel="noopener noreferrer">' + esc(t.view) + "</a>" : "";
    c.innerHTML = '<p class="cv-muted">' + esc(t.intro) + "</p>" +
      '<div class="cv-pstats">' +
      '<div><b>' + r.avg_ms + ' ms</b><span>' + t.avg + "</span></div>" +
      '<div><b>' + r.p95_ms + ' ms</b><span>' + t.p95 + "</span></div>" +
      '<div><b>' + r.max_ms + ' ms</b><span>' + t.max + "</span></div>" +
      '<div><b>' + r.error_pct + ' %</b><span>' + t.err + "</span></div>" +
      '<div><b>' + r.samples + "</b><span>" + t.req + "</span></div></div>" +
      '<h3 class="cv-h3">' + esc(t.chart1) + "</h3>" + lineChart(runs, t) +
      '<h3 class="cv-h3 cv-gap">' + esc(t.chart2) + "</h3>" + barChart(r, t, l) +
      '<p class="cv-pmeta">' + esc(t.dt) + ": " + esc(fmtDate(r.date, l)) + " \u00b7 " + esc(r.tool) + " \u00b7 " + esc(t.via) + " " + esc(r.runner) + " \u00b7 " + esc(t.target) + ": " + esc(String(r.target).replace(/^https?:\/\//, "")) + " \u00b7 " + runs.length + " " + t.runs + link + "<br>" + esc(t.note) + "</p>";
  }


export function PerformanceSlot({inline=false}={}){
 const ref=React.useRef(null),[data,setData]=React.useState(null),[failed,setFailed]=React.useState(false);
 React.useEffect(()=>{const ctl=new AbortController();fetch(URL_,{cache:'no-store',signal:ctl.signal}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(raw=>{const next=normalize(raw);if(next.runs.length)setData(next);else setFailed(true)}).catch(()=>{if(!ctl.signal.aborted)setFailed(true)});return ()=>ctl.abort()},[]);
 React.useEffect(()=>{const root=ref.current;const paint=()=>render(root,data,failed);paint();const mo=new MutationObserver(paint);mo.observe(root.closest('.cv-root'),{attributes:true,attributeFilter:['lang']});return ()=>mo.disconnect()},[data,failed]);
 return <section id={inline?"mg-highlight-content-perf":"perf"} className="cv-section" ref={ref}><div><div className="cv-kicker">Performance</div><h2 className="cv-h2">Load test results, measured with JMeter</h2></div><div className="cv-card cv-pcard" /></section>;
}
