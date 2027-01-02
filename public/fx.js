// What moves apart from the chip. Nothing here carries content: without it the page reads the same.
// 1 letters   2 titles that widen with the scroll   3 drawings that assemble and figures that decode
// 4 the pixels under the cursor   5 the page dissolving into the black footer   6 the theme switch
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement, $ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  // fixed noise, so a pixel keeps its turn while the page moves back and forth
  var noise = function (x, y) { var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  root.classList.add('fx');

  /* 1. Hero: each letter is a span. They open one after another, and thin out near the cursor. */
  var h1 = document.querySelector('.hero h1'), letters = [];
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    [].forEach.call(h1.children, function (line) {
      var words = line.textContent.split(' ');
      line.setAttribute('aria-hidden', 'true'); line.textContent = '';
      words.forEach(function (w, i) {
        var word = document.createElement('b');
        w.split('').forEach(function (ch) { var s = document.createElement('i'); s.textContent = ch; word.appendChild(s); letters.push({ el: s, w: 750, want: 750 }); });
        line.appendChild(word); if (i < words.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
    letters.forEach(function (l, i) { l.el.style.animationDelay = 120 + i * 16 + 'ms'; });
    setTimeout(function () { h1.classList.add('ready'); }, 120 + letters.length * 16 + 750);
  }
  function thin(x, y) {
    if (!h1 || !h1.classList.contains('ready')) return;
    var box = h1.getBoundingClientRect(), reach = box.height * 0.85;
    if (y === null || box.bottom < 0) { letters.forEach(function (l) { l.want = 750; }); return; }
    letters.forEach(function (l) {
      var r = l.el.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
      l.want = 750 - 560 * Math.pow(clamp(1 - d / reach), 1.5);
    });
  }

  /* 2. Section titles go from narrow to wide as they come up. */
  var titles = $('.head h1, .head h2');
  function widen() {
    titles.forEach(function (t) {
      var top = t.getBoundingClientRect().top, k = clamp((innerHeight * 1.02 - top) / (innerHeight * 0.62));
      k = 1 - Math.pow(1 - k, 3);
      t.style.fontVariationSettings = "'wdth' " + (62 + (innerWidth < 700 ? 36 : 54) * k).toFixed(1) + ", 'wght' " + (420 + 380 * k).toFixed(0);
    });
  }

  /* 3. Drawings put themselves together, figures decode. Once each. */
  var DIGITS = '0123456789';
  $('.study .px, .project .px').forEach(function (svg) {
    [].forEach.call(svg.querySelectorAll('rect, g, path'), function (r, i, all) { r.style.setProperty('--d', Math.round(Math.random() * 420 + (i / all.length) * 260) + 'ms'); });
  });
  var show = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      show.unobserve(e.target); e.target.classList.add('in');
      var stat = e.target.querySelector('.stat'); if (!stat) return;
      var text = stat.textContent, from = performance.now(); stat.setAttribute('aria-label', text); stat.style.minWidth = stat.offsetWidth + 'px';
      (function step(now) {
        var k = (now - from) / 900;
        stat.textContent = text.split('').map(function (c, i) { return /\d/.test(c) && k < 0.25 + (i / text.length) * 0.75 ? DIGITS[Math.floor(Math.random() * 10)] : c; }).join('');
        if (k < 1) requestAnimationFrame(step); else stat.textContent = text;
      })(from);
    });
  }, { threshold: 0.35 });
  $('.study, .project').forEach(function (el) { show.observe(el); });

  /* 4. The ground: a grid that only shows where the cursor has just been. */
  var ground = document.createElement('canvas'), gx = ground.getContext('2d'), CELL = 26, lit = new Map(), last = null;
  ground.className = 'ground'; ground.setAttribute('aria-hidden', 'true'); document.body.prepend(ground);
  function light(x, y) {
    var c = Math.floor(x / CELL), r = Math.floor(y / CELL), key = c + ',' + r;
    if (!lit.has(key) || lit.get(key).k < 0.6) lit.set(key, { c: c, r: r, k: 1, red: Math.random() < 0.09 });
    if (Math.random() < 0.35) { c += Math.round(Math.random() * 2 - 1); r += Math.round(Math.random() * 2 - 1); lit.set(c + ',' + r, { c: c, r: r, k: 0.55, red: false }); }
  }
  function paint() {
    gx.clearRect(0, 0, ground.width, ground.height);
    lit.forEach(function (p, key) {
      p.k -= 0.017; if (p.k <= 0) { lit.delete(key); return; }
      // steps, not a smooth fade: it goes out like a screen
      var a = Math.ceil(p.k * 5) / 5;
      gx.fillStyle = p.red ? 'rgba(236,65,40,' + a * 0.85 + ')' : 'rgba(128,130,126,' + a * 0.2 + ')';
      gx.fillRect(p.c * CELL, p.r * CELL, CELL - 2, CELL - 2);
    });
  }
  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (last) { var n = Math.min(24, Math.ceil(Math.hypot(e.clientX - last.x, e.clientY - last.y) / CELL)); for (var i = 1; i <= n; i++) light(last.x + ((e.clientX - last.x) * i) / n, last.y + ((e.clientY - last.y) * i) / n); }
    last = { x: e.clientX, y: e.clientY }; thin(last.x, last.y);
  }, { passive: true });
  root.addEventListener('pointerleave', function () { last = null; thin(0, null); });

  /* 5. The end of the page breaks into pixels until it is the black footer. */
  var foot = document.querySelector('footer'), edge = document.createElement('canvas'), ex = edge.getContext('2d'), cols, rows, size, drawn = -1;
  edge.className = 'edge'; edge.setAttribute('aria-hidden', 'true'); foot.prepend(edge);
  function dissolve() {
    var k = clamp((innerHeight - foot.getBoundingClientRect().top + rows * size * 0.9) / (innerHeight * 0.85 + rows * size * 0.5));
    k = Math.round(k * 120) / 120; if (k === drawn) return; drawn = k;
    ex.clearRect(0, 0, edge.width, edge.height); ex.fillStyle = '#0F0F10';
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var depth = (y + 1) / rows; // the rows by the footer fill first
      if (noise(x, y) < depth * depth * 0.25 + k * 1.5 * depth - 0.28) { var l = Math.round(x * size), t = Math.round(y * size); ex.fillRect(l, t, Math.round((x + 1) * size) - l, Math.round((y + 1) * size) - t); } // whole pixels, no seams
    }
  }

  /* 6. Theme: the new colour arrives in pixels from the button. */
  var cover = document.createElement('canvas'), cx = cover.getContext('2d'), busy = false;
  cover.className = 'cover'; cover.setAttribute('aria-hidden', 'true');
  window.pixelSwitch = function (from, colour, change) {
    if (busy) return; busy = true;
    var s = Math.max(28, Math.round(innerWidth / 34)), w = Math.ceil(innerWidth / s), h = Math.ceil(innerHeight / s), far = Math.hypot(innerWidth, innerHeight);
    cover.width = innerWidth; cover.height = innerHeight; document.body.appendChild(cover); cx.fillStyle = colour;
    var t0 = performance.now(), turned = false;
    (function step(now) {
      var k = (now - t0) / 480;
      if (k >= 1.05 && !turned) { turned = true; change(); t0 = now; k = 0; }
      cx.clearRect(0, 0, cover.width, cover.height);
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var at = (Math.hypot(x * s - from.x, y * s - from.y) / far) * 0.68 + noise(x, y) * 0.32;
        if (turned ? at > k : at < k) cx.fillRect(x * s, y * s, s, s);
      }
      if (turned && k >= 1) { cover.remove(); busy = false; return; }
      requestAnimationFrame(step);
    })(t0);
  };

  function resize() {
    ground.width = innerWidth; ground.height = innerHeight;
    cols = innerWidth < 700 ? 13 : 30; size = foot.clientWidth / cols; rows = innerWidth < 700 ? 8 : 7;
    edge.width = foot.clientWidth; edge.height = Math.round(rows * size); root.style.setProperty('--edge', edge.height + 'px'); drawn = -1;
    widen(); dissolve();
  }
  addEventListener('resize', resize); addEventListener('load', resize); resize();
  addEventListener('scroll', function () { widen(); dissolve(); }, { passive: true });
  (function loop() {
    if (lit.size || ground.dirty) { ground.dirty = lit.size > 0; paint(); }
    letters.forEach(function (l) {
      if (Math.abs(l.want - l.w) < 1) return;
      l.w += (l.want - l.w) * 0.14; l.el.style.fontVariationSettings = "'wght' " + l.w.toFixed(0);
    });
    requestAnimationFrame(loop);
  })();
})();
