/* New Year 2027 greeting.
   Shows once on every page load of 1 January 2027 in the visitor's own time zone:
   a short fireworks animation and "Happy New Year 2027" (German on the German site).
   It never blocks the page: the overlay ignores pointer events, adds no focusable
   elements, closes itself after a few seconds and closes on the first click or key.
   No dependencies, no build step. Loaded with defer from the Interactive and the
   Classic pages. */
(function () {
  'use strict';

  var YEAR = 2027;
  var SHOW_MS = 9000;
  var FADE_MS = 700;

  try {
    var now = new Date();
    if (now.getFullYear() !== YEAR || now.getMonth() !== 0 || now.getDate() !== 1) return;
  } catch (e) {
    return;
  }

  /* A greeting is for people, not for automated browsers: a full-screen animation
     would slow the regression suite that gates every deploy. Playwright and other
     drivers set navigator.webdriver, so they skip it. ?newyear=1 shows it anyway,
     which is how the suite tests it. */
  try {
    var forced = /[?&]newyear=1(&|$)/.test(location.search);
    if (navigator.webdriver && !forced) return;
  } catch (e) {}

  function start() {
    try {
      build();
    } catch (e) {
      /* A decoration must never break the page. */
    }
  }

  function build() {
    if (document.querySelector('[data-cv-newyear]')) return;

    var lang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    if (lang.indexOf('de') !== 0) {
      try {
        if (localStorage.getItem('cvlang') === 'de') lang = 'de';
      } catch (e) {}
    }
    var german = lang.indexOf('de') === 0;
    var greeting = german ? 'Frohes neues Jahr' : 'Happy New Year';

    var reduce = false;
    try {
      reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}

    var style = document.createElement('style');
    style.textContent = [
      '[data-cv-newyear]{position:fixed;inset:0;z-index:2147483000;pointer-events:none;',
      'display:flex;align-items:center;justify-content:center;overflow:hidden;',
      'background:radial-gradient(120% 90% at 50% 100%,rgba(29,78,216,.52),rgba(6,11,24,.965) 58%,rgba(2,4,10,.985));',
      'opacity:0;transition:opacity .5s ease;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}',
      '[data-cv-newyear][data-state=in]{opacity:1}',
      '[data-cv-newyear][data-state=out]{opacity:0}',
      '[data-cv-newyear] canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
      '[data-cv-newyear] .cv-ny-text{position:relative;text-align:center;padding:0 22px;',
      'transform:translateY(10px) scale(.97);transition:transform .9s cubic-bezier(.2,.7,.2,1);}',
      '[data-cv-newyear][data-state=in] .cv-ny-text{transform:none}',
      '[data-cv-newyear] .cv-ny-line{margin:0;font-size:clamp(22px,4.2vw,40px);font-weight:600;',
      'letter-spacing:.02em;color:#dbeafe;text-shadow:0 2px 24px rgba(8,16,40,.8)}',
      '[data-cv-newyear] .cv-ny-year{margin:6px 0 0;font-size:clamp(64px,15vw,168px);font-weight:800;',
      'line-height:.95;letter-spacing:-.02em;',
      'background:linear-gradient(180deg,#ffffff 12%,#bfdbfe 52%,#60a5fa 100%);',
      '-webkit-background-clip:text;background-clip:text;color:transparent;',
      'filter:drop-shadow(0 10px 34px rgba(37,99,235,.55))}',
      '[data-cv-newyear] .cv-ny-sub{margin:14px 0 0;font-size:clamp(11px,3.1vw,16px);font-weight:500;',
      'letter-spacing:.14em;text-transform:uppercase;color:rgba(191,219,254,.82)}',
      '@media (min-width:900px){[data-cv-newyear]{-webkit-backdrop-filter:blur(12px) saturate(.9);backdrop-filter:blur(12px) saturate(.9)}}',
      '@media (prefers-reduced-motion:reduce){[data-cv-newyear] .cv-ny-text{transition:none}}'
    ].join('');

    var box = document.createElement('div');
    box.setAttribute('data-cv-newyear', '');
    box.setAttribute('data-state', '');
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');

    var text = document.createElement('div');
    text.className = 'cv-ny-text';
    var line = document.createElement('p');
    line.className = 'cv-ny-line';
    line.textContent = greeting;
    var year = document.createElement('p');
    year.className = 'cv-ny-year';
    year.textContent = String(YEAR);
    var sub = document.createElement('p');
    sub.className = 'cv-ny-sub';
    sub.textContent = german ? 'Alles Gute für dich' : 'Wishing you a great year ahead';
    text.appendChild(line);
    text.appendChild(year);
    text.appendChild(sub);
    box.appendChild(text);

    var canvas = null;
    if (!reduce) {
      canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      box.appendChild(canvas);
    }

    document.head.appendChild(style);
    document.body.appendChild(box);

    requestAnimationFrame(function () {
      box.setAttribute('data-state', 'in');
    });

    var stop = reduce ? function () {} : fireworks(canvas);

    var done = false;
    function close() {
      if (done) return;
      done = true;
      try {
        stop();
      } catch (e) {}
      box.setAttribute('data-state', 'out');
      window.setTimeout(function () {
        if (box.parentNode) box.parentNode.removeChild(box);
      }, FADE_MS + 120);
    }

    window.setTimeout(close, SHOW_MS);
    window.addEventListener('pointerdown', close, { capture: true, once: true });
    window.addEventListener('keydown', close, { capture: true, once: true });
    window.addEventListener('wheel', close, { capture: true, once: true, passive: true });
  }

  /* Fireworks: rockets rise from the bottom, burst into particles, fade out.
     Every particle is a short streak; colours follow the site palette. */
  function fireworks(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var W = 0;
    var H = 0;
    var palette = [
      [96, 165, 250],
      [59, 130, 246],
      [147, 197, 253],
      [45, 212, 191],
      [250, 204, 21],
      [244, 114, 182],
      [255, 255, 255]
    ];

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    var rockets = [];
    var sparks = [];
    var frame = 0;
    var raf = 0;
    var last = 0;
    var running = true;

    function colour() {
      var c = palette[(Math.random() * palette.length) | 0];
      return c;
    }

    function launch(delay) {
      var x = W * (0.12 + Math.random() * 0.76);
      var target = H * (0.16 + Math.random() * 0.34);
      rockets.push({
        x: x,
        y: H + 8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(H - target) / (52 + Math.random() * 22),
        target: target,
        colour: colour(),
        born: frame + (delay || 0)
      });
    }

    function burst(x, y, c, big) {
      var count = big ? 110 : 74;
      var speed = big ? 6.4 : 4.9;
      for (var i = 0; i < count; i++) {
        var a = (i / count) * Math.PI * 2 + Math.random() * 0.14;
        var s = speed * (0.35 + Math.random() * 0.9);
        var tint = Math.random() < 0.22 ? palette[6] : c;
        sparks.push({
          x: x,
          y: y,
          px: x,
          py: y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          decay: 0.009 + Math.random() * 0.012,
          c: tint
        });
      }
    }

    // opening burst, then a steady show
    launch(0);
    launch(5);
    launch(12);
    launch(20);
    var nextLaunch = 24;

    function tick(t) {
      if (!running) return;
      if (!last) last = t;
      var dt = Math.min((t - last) / 16.67, 2.4);
      last = t;
      frame += dt;

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      if (frame > nextLaunch) {
        launch(0);
        if (Math.random() < 0.4) launch(6);
        nextLaunch = frame + 16 + Math.random() * 20;
      }

      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        if (frame < r.born) continue;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.028 * dt;
        ctx.strokeStyle = 'rgba(219,234,254,.75)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.vx * 3, r.y - r.vy * 3);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.95)';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.target || r.vy >= -0.6) {
          burst(r.x, r.y, r.colour, r.vy < -6);
          rockets.splice(i, 1);
        }
      }

      for (var j = sparks.length - 1; j >= 0; j--) {
        var p = sparks[j];
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.062 * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          sparks.splice(j, 1);
          continue;
        }
        var rgb = p.c[0] + ',' + p.c[1] + ',' + p.c[2];
        var a = Math.max(p.life, 0);
        ctx.strokeStyle = 'rgba(' + rgb + ',' + (a * 0.22).toFixed(3) + ')';
        ctx.lineWidth = 6 * a + 1.4;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(' + rgb + ',' + a.toFixed(3) + ')';
        ctx.lineWidth = 1.9 * a + 0.5;
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);

    function onVisibility() {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (running && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    }
    document.addEventListener('visibilitychange', onVisibility);

    function onResize() {
      resize();
    }
    window.addEventListener('resize', onResize);

    return function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      rockets.length = 0;
      sparks.length = 0;
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
