// The object that travels down the page: a microchip with Hache's cat in relief.
// Wide windows: a fixed transparent canvas between the section backgrounds and the text. Each element with data-chip="pose" says where the chip rests when that element reaches
// the top of the window; between two of them the chip moves with the scroll.
// Phones: no travelling. The canvas is placed inside a .slot (hero, projects, footer) and scrolls with the
// page like a picture. In the hero and the footer it is always the cat; in the projects it is the screen of
// a carousel, and draws the project the reader has swiped to.
import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, DirectionalLight, Group, InstancedMesh, Line, LineBasicMaterial, MeshBasicMaterial,
  Matrix4, Mesh, MeshStandardMaterial, PerspectiveCamera, QuadraticBezierCurve3, Scene, sRGBEncoding, Vector3, WebGLRenderer,
} from 'three';
import { CAT_ROWS, shapes } from './pixels.mjs';

const RED = 0xec4128;
// three r128 wants linear colours when the output is sRGB
const hex = (c) => new Color(c).convertSRGBToLinear();
const TURN = Math.PI * 2;

// x, y: place on screen. rx: tilt. ry: turn (whole turns leave the cat facing the reader). lit: nodes on.
const WIDE = {
  hero:     { x: 2.98, y: -0.05, rx: 0.98, ry: -0.38, scale: 1.04, lit: 1 },
  research: { x: 3.3,  y: -0.1,  rx: 1.08, ry: TURN - 0.3, scale: 0.78, lit: 3 },
  projects: { x: 3.3,  y: 0,     rx: 1.12, ry: TURN * 2 - 0.22, scale: 0.84, lit: 4 },
  brands:   { x: 3.3,  y: 0,     rx: 1.12, ry: TURN * 2 + 0.25, scale: 0.7, lit: 5 },
  about:    { x: 3.3,  y: -0.1,  rx: 1.02, ry: TURN * 3 - 0.35, scale: 0.78, lit: 5 },
  contact:  { x: 0,    y: 1,     rx: 1.02, ry: TURN * 4, scale: 0.98, lit: 6 },
};
// ---------- the screen: cubes that leave one drawing and land in another ----------
const INK = { f: 0xdcdcd8, a: RED, m: 0x77797a, p: 0xff2e7e };
const cells = (() => {
  const cache = {};
  const cat = () => CAT_ROWS.flatMap((row, z) => [...row].flatMap((c, x) => (c === '.' ? [] : [{ x, z, ink: c === 'r' ? 'a' : 'f' }])));
  const paint = ([w, h, rects], body) => {
    const grid = Array.from({ length: h }, () => Array(w).fill(null));
    for (const [x, y, rw, rh, ink = 'f'] of rects)
      for (let j = y; j < y + rh; j++) for (let i = x; i < x + rw; i++) if (grid[j] && i < w) grid[j][i] = ink === 'b' ? null : ink === 'f' ? body : ink;
    return grid.flatMap((row, z) => row.flatMap((ink, x) => (ink ? [{ x, z, ink }] : [])));
  };
  return (id) => (cache[id] ??= (() => {
    const [w, h] = id === 'cat' ? [18, 17] : shapes[id];
    const u = id === 'cat' ? 0.092 : Math.min(1.74 / w, 1.66 / h);
    return (id === 'cat' ? cat() : paint(shapes[id], id === 'yogurt' ? 'p' : 'f')).map((c) => ({
      x: (c.x - w / 2 + 0.5) * u, z: (c.z - h / 2 + 0.5) * u, u, ink: c.ink,
    }));
  })());
})();
const COUNT = Math.max(...['cat', ...Object.keys(shapes)].map((id) => cells(id).length));

function pixelRelief() {
  const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial({ metalness: 0.05, roughness: 0.55 }), COUNT);
  mesh.frustumCulled = false;
  const ink = Object.fromEntries(Object.entries(INK).map(([k, v]) => [k, hex(v)])), dark = hex(0x3a1a15);
  const cubes = Array.from({ length: COUNT }, () => ({ x: 0, z: 0, y: 0, u: 0, color: ink.f.clone(), from: null, to: null, wait: 0 }));
  const m = new Matrix4();
  let shown = null, since = 0, moving = false, blinkOn = null;
  const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

  // how: 'drop' falls from above, 'burst' jumps and lands on itself, 'cut' changes with no animation
  function show(id, t, how) {
    if (id === shown && how !== 'burst') return;
    const drop = how === 'drop', cut = how === 'cut', burst = how === 'burst';
    shown = id; since = t; moving = true; blinkOn = null;
    const list = cells(id);
    cubes.forEach((c, i) => {
      // spread the new drawing over all the cubes, so they cross instead of sliding in rows
      const to = i < list.length ? list[(i * 7919) % list.length] : null;
      c.to = to ? { ...to } : { x: c.x, z: c.z, u: 0, ink: null };
      if (drop || cut) { c.x = c.to.x; c.z = c.to.z; c.u = c.to.u; if (to) c.color.copy(ink[to.ink]); }
      c.from = { x: c.x, z: c.z, u: c.u, color: c.color.clone() };
      c.wait = cut ? -9 : burst ? Math.random() * 0.12 : drop ? Math.hypot(c.to.x, c.to.z) * 0.5 + Math.random() * 0.25 : Math.random() * 0.28;
      c.hop = drop ? 2.4 : burst ? 0.5 + Math.random() * 1.3 : 0.25 + Math.random() * 0.55;
    });
  }

  function tick(t, calm) {
    const on = calm || t % 1.2 < 0.75, blinking = shown === 'cat' && on !== blinkOn;
    if (!moving && !blinking) return;
    let busy = false;
    cubes.forEach((c, i) => {
      if (moving) {
        const k = calm ? 1 : Math.max(0, Math.min(1, (t - since - c.wait) / 0.62)), e = ease(k);
        if (k < 1) busy = true;
        c.x = c.from.x + (c.to.x - c.from.x) * e;
        c.z = c.from.z + (c.to.z - c.from.z) * e;
        c.u = c.from.u + (c.to.u - c.from.u) * e;
        c.y = c.hop === 2.4 ? (1 - e) * c.hop : Math.sin(Math.PI * e) * c.hop;
        if (c.to.ink) c.color.copy(c.from.color).lerp(ink[c.to.ink], e);
        const side = c.u * 0.985 || 1e-5;
        m.makeScale(side, c.u ? 0.06 : 1e-5, side).setPosition(c.x, 0.145 + c.y, c.z);
        mesh.setMatrixAt(i, m);
      }
      mesh.setColorAt(i, shown === 'cat' && c.to.ink === 'a' && !on ? dark : c.color);
    });
    moving = busy; blinkOn = on;
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
  }
  return { mesh, show, tick, get shown() { return shown; } };
}

function build() {
  const g = new Group();
  const std = (color, metalness, roughness) => new MeshStandardMaterial({ color: hex(color), metalness, roughness });
  const box = (w, h, d, mat, y) => { const m = new Mesh(new BoxGeometry(w, h, d), mat); m.position.y = y; g.add(m); return m; };
  box(2.3, 0.18, 2.3, std(0x2b2b2f, 0.35, 0.5), 0);
  box(2.02, 0.03, 2.02, std(0x1d1d20, 0.3, 0.6), 0.1);

  const pinMat = std(0xa9aba8, 0.45, 0.4);
  const pins = new InstancedMesh(new BoxGeometry(0.075, 0.05, 0.22), pinMat, 40);
  const m = new Matrix4();
  for (let side = 0, n = 0; side < 4; side++) for (let i = 0; i < 10; i++) {
    m.makeRotationY((side * Math.PI) / 2);
    m.multiply(new Matrix4().makeTranslation(-0.99 + i * 0.22, -0.02, 1.25));
    pins.setMatrixAt(n++, m);
  }
  g.add(pins);

  const relief = pixelRelief();
  g.add(relief.mesh);

  // six pixels wired to the chip, lit one by one on the way down
  const nodes = [0.55, -0.4, 0.7, -0.55, 0.45, -0.3].map((h, i) => {
    const a = (i / 6) * TURN + 0.5, end = new Vector3(Math.cos(a) * 2.35, h, Math.sin(a) * 2.35), start = new Vector3(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3);
    const mat = new MeshStandardMaterial({ color: hex(0x8b8d89), emissive: hex(RED), emissiveIntensity: 0, roughness: 0.5 });
    const cube = new Mesh(new BoxGeometry(0.15, 0.15, 0.15), mat);
    cube.position.copy(end); g.add(cube);
    const lineMat = new LineBasicMaterial({ color: hex(0x8b8d89), transparent: true, opacity: 0.6 });
    const curve = new QuadraticBezierCurve3(start, start.clone().lerp(end, 0.55).setY(h * 1.5), end);
    g.add(new Line(new BufferGeometry().setFromPoints(curve.getPoints(24)), lineMat));
    const spark = new Mesh(new BoxGeometry(0.06, 0.06, 0.06), new MeshBasicMaterial({ color: hex(RED) }));
    g.add(spark);
    return { mat, lineMat, cube, curve, spark };
  });
  return { g, relief, nodes };
}

export function start(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = sRGBEncoding;
  const scene = new Scene(), camera = new PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 8;
  const { g, relief, nodes } = build();
  scene.add(g, new AmbientLight(0xffffff, 0.75));
  const light = (i, x, y, z) => { const l = new DirectionalLight(0xffffff, i); l.position.set(x, y, z); scene.add(l); return l; };
  const key = light(0.75, 3, 5, 6); light(0.3, -5, 2, 2);

  const grey = hex(0x8b8d89), red = hex(RED);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stops = [...document.querySelectorAll('[data-chip]')];
  let tops, mx = 0, my = 0, sx = 0, sy = 0, now = null;

  const slots = [...document.querySelectorAll('.slot')], deck = document.querySelector('.deck .slot'), rail = document.querySelector('.grid');
  const seen = new Map();
  let phone = false, slot = null, wantShown = 'cat';
  document.documentElement.classList.add('chip-on'); // turns the projects into a carousel on phones

  function resize() {
    phone = innerWidth < 900 && slots.length > 0;
    if (phone) { if (!slot) slot = slots[0]; if (canvas.parentNode !== slot) slot.append(canvas); }
    else if (canvas.parentNode !== document.body) { document.body.prepend(canvas); wantShown = 'cat'; now = null; }
    const w = phone ? slot.clientWidth : innerWidth, h = phone ? slot.clientHeight : innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    // wide poses are drawn for 16:10; on narrower windows they close in towards the centre
    g.userData.squeeze = phone ? 1 : Math.min(1, w / h / 1.6);
    tops = stops.map((el) => el.getBoundingClientRect().top + scrollY);
  }

  // The slot with more of itself on screen gets the chip.
  const watch = new IntersectionObserver((list) => {
    list.forEach((e) => seen.set(e.target, e.intersectionRatio));
    if (!phone) return;
    const best = slots.reduce((x, y) => ((seen.get(y) || 0) > (seen.get(x) || 0) ? y : x));
    if (best === slot || !seen.get(best)) return;
    slot = best; resize(); now = null;
    wantShown = slot === deck ? current() : 'cat';
    relief.show(wantShown, performance.now() / 1000, 'cut');
  }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
  slots.forEach((el) => watch.observe(el));

  // The carousel: the project in the middle is the one on the chip.
  const cards = rail ? [...rail.children] : [], dots = [...document.querySelectorAll('.dots i')];
  const place = () => (cards.length > 1 ? rail.scrollLeft / (cards[1].offsetLeft - cards[0].offsetLeft) : 0);
  const current = () => cards[Math.max(0, Math.min(cards.length - 1, Math.round(place())))].firstElementChild.dataset.show;
  const mark = () => {
    const at = Math.round(place());
    cards.forEach((c, i) => c.classList.toggle('on', i === at)); dots.forEach((d, i) => d.classList.toggle('on', i === at));
    if (phone && slot === deck) wantShown = current();
  };
  if (rail) { rail.addEventListener('scroll', mark, { passive: true }); mark(); }

  function still() { // the pose on phones: centred in its slot, turning a little with the swipe
    const wide = (6.63 * slot.clientWidth) / slot.clientHeight, swipe = slot === deck ? place() - Math.round(place()) : 0;
    return { x: 0, y: 0, rx: 1.04, ry: -0.16 - swipe * 0.9, scale: Math.min(1.22, wide / 5.3), lit: slot.parentNode.matches('.hero') ? 1 : slot === deck ? 4 : 6 };
  }

  function target() {
    if (phone) return still();
    const h = innerHeight, end = document.documentElement.scrollHeight - h;
    let p = { ...WIDE[stops[0].dataset.chip] };
    for (let i = 1; i < stops.length; i++) {
      // from the moment the element enters until it reaches the top (or the page ends)
      const from = tops[i] - h, to = Math.min(tops[i], end), k = Math.max(0, Math.min(1, (scrollY - from) / Math.max(1, to - from)));
      if (k === 0) break;
      const e = k * k * (3 - 2 * k), b = WIDE[stops[i].dataset.chip];
      for (const key in p) p[key] += (b[key] - p[key]) * e;
    }
    return p;
  }

  // What the chip draws: whatever the reader points at, and the cat the rest of the time.
  let started = false, clock = 0, timer, spin = 0, spinV = 0, kick = 0, held = null;
  const ask = (id, after) => { clearTimeout(timer); timer = setTimeout(() => { wantShown = id; }, after); };
  document.querySelectorAll('[data-show]').forEach((el) => {
    const on = () => { if (!phone) ask(el.dataset.show, 60); }, out = () => { if (!phone) ask('cat', 450); };
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') on(); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') out(); });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) on(); }); el.addEventListener('blur', out);
  });

  // Touch it: a tap throws the cubes in the air and they fall back in place, a mouse drag spins it.
  const spot = new Vector3();
  const hits = (e) => {
    if (e.target.closest?.('a, button, .project')) return false;
    const box = canvas.getBoundingClientRect(), px = box.height / (2 * camera.position.z * Math.tan(Math.PI / 8));
    spot.copy(g.position).project(camera);
    return Math.hypot(box.left + ((spot.x + 1) * box.width) / 2 - e.clientX, box.top + ((1 - spot.y) * box.height) / 2 - e.clientY) < 1.45 * g.scale.x * px;
  };
  // pointer events and not click: iPhones send no click on things that are not links
  let touch = null;
  addEventListener('pointerdown', (e) => {
    touch = e.isPrimary && e.button === 0 && hits(e) ? { x: e.clientX, y: e.clientY, at: performance.now() } : null;
    held = touch && e.pointerType === 'mouse' ? { x: e.clientX } : null;
  });
  addEventListener('mousedown', (e) => { if (held) e.preventDefault(); }); // no text selection while it spins
  addEventListener('pointercancel', () => { touch = held = null; });
  addEventListener('pointerup', (e) => {
    const tap = touch && Math.hypot(e.clientX - touch.x, e.clientY - touch.y) < 9 && performance.now() - touch.at < 450;
    touch = held = null;
    if (!tap) return;
    relief.show(relief.shown, clock, 'burst'); kick = 1;
  });
  addEventListener('pointermove', (e) => {
    if (held) { const d = e.clientX - held.x; held.x = e.clientX; spin += d * 0.011; spinV = d * 0.011; }
    else if (e.pointerType === 'mouse') document.documentElement.classList.toggle('on-chip', hits(e));
  }, { passive: true });

  function frame(ms) {
    const t = ms / 1000, want = target();
    clock = t;
    if (!started) { relief.show('cat', t, 'drop'); started = true; }
    if (!now || calm) now = want; else for (const k in want) now[k] += (want[k] - now[k]) * 0.11;
    sx += (mx - sx) * 0.06; sy += (my - sy) * 0.06;
    if (phone && !seen.get(slot)) return; // off screen: nothing to draw
    if (wantShown !== relief.shown) relief.show(wantShown, t);
    relief.tick(t, calm);
    if (!held) { // let go: it keeps turning, then settles facing the reader
      spin += spinV; spinV *= 0.95;
      spinV += (Math.round(spin / TURN) * TURN - spin) * 0.006;
    }
    kick *= 0.9;
    const sway = calm ? 0 : Math.sin(t * 0.5) * 0.16, q = g.userData.squeeze;
    g.position.set(now.x * q, now.y + (calm ? 0 : Math.sin(t * 1.1) * 0.06), 0);
    g.scale.setScalar(now.scale * (0.35 + 0.65 * q) * (1 - Math.sin(kick * Math.PI) * 0.09));
    g.rotation.set(now.rx + sy * 0.18, now.ry + sway + sx * 0.3 + spin, 0);
    key.position.x = 3 + sx * 4;
    nodes.forEach((n, i) => {
      const a = Math.max(0, Math.min(1, now.lit - i));
      n.mat.emissiveIntensity = a * 0.4; n.mat.color.copy(grey).lerp(red, a); n.lineMat.color.copy(grey).lerp(red, a);
      n.cube.rotation.y = calm ? 0 : t * 0.4 + i;
      // current running down the lit wires
      const k = (t * 0.55 + i * 0.37) % 1.6;
      n.spark.visible = !calm && a > 0.5 && k < 1;
      if (n.spark.visible) n.curve.getPoint(k, n.spark.position);
      n.cube.scale.setScalar(1 + (a > 0.5 && k > 1 ? Math.max(0, 1.25 - k) * 1.8 : 0) + kick * 0.5);
    });
    renderer.render(scene, camera);
  }

  resize();
  addEventListener('resize', resize);
  addEventListener('load', resize);
  document.fonts?.ready.then(resize);
  addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  renderer.setAnimationLoop(frame);
}

const canvas = document.querySelector('canvas.chip');
if (canvas) try { start(canvas); } catch (e) { canvas.remove(); console.info("chip off:", e.message); /* no WebGL: the page reads the same without it */ }
