// The object that travels down the page: a microchip with Hache's cat in relief.
// It sits on a fixed transparent canvas between the section backgrounds and the text.
// Each element with data-chip="pose" says where the chip rests when that element reaches
// the top of the window; between two of them the chip moves with the scroll.
import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, DirectionalLight, Group, InstancedMesh, Line, LineBasicMaterial,
  Matrix4, Mesh, MeshStandardMaterial, PerspectiveCamera, QuadraticBezierCurve3, Scene, sRGBEncoding, Vector3, WebGLRenderer,
} from 'three';
import { CAT_ROWS } from './pixels.mjs';

const RED = 0xec4128;
// three r128 wants linear colours when the output is sRGB
const hex = (c) => new Color(c).convertSRGBToLinear();
const TURN = Math.PI * 2;

// x, y: place on screen. rx: tilt. ry: turn (whole turns leave the cat facing the reader). lit: nodes on.
const WIDE = {
  hero:     { x: 2.8,  y: -0.05, rx: 0.98, ry: -0.38, scale: 1.12, lit: 1 },
  research: { x: 3.3,  y: -0.1,  rx: 1.08, ry: TURN - 0.3, scale: 0.78, lit: 3 },
  projects: { x: 2.9,  y: 2.35,  rx: 0.95, ry: TURN + 0.3, scale: 0.36, lit: 4 },
  away:     { x: 2.9,  y: 5.4,   rx: 0.8,  ry: TURN + 1, scale: 0.36, lit: 4 },
  about:    { x: 3.3,  y: -0.1,  rx: 1.02, ry: TURN * 2 - 0.35, scale: 0.78, lit: 5 },
  contact:  { x: 0,    y: 1,     rx: 1.02, ry: TURN * 3, scale: 0.98, lit: 6 },
};
const NARROW = {
  hero:     { x: 0.1,  y: -1.55, rx: 1,    ry: -0.3, scale: 0.56, lit: 1 },
  research: { x: 0.9,  y: 5.4,   rx: 1,    ry: 2, scale: 0.4, lit: 3 },
  projects: { x: 0.9,  y: 5.4,   rx: 1,    ry: 2, scale: 0.001, lit: 4 },
  away:     { x: 0.9,  y: 5.4,   rx: 1,    ry: 2, scale: 0.001, lit: 4 },
  about:    { x: 0,    y: -5.4,  rx: 1,    ry: TURN, scale: 0.001, lit: 5 }, // comes back from below, with the footer
  contact:  { x: 0,    y: 0.95,  rx: 1,    ry: TURN * 2, scale: 0.62, lit: 6 },
};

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

  // the cat, one cube per pixel; the cursor of its right eye is the only red part
  const u = 0.092, ox = -9 * u + u / 2, oz = -8.5 * u + u / 2, cubes = [], eye = [];
  CAT_ROWS.forEach((row, z) => [...row].forEach((c, x) => { if (c !== '.') (c === 'r' ? eye : cubes).push([ox + x * u, oz + z * u]); }));
  const relief = (list, mat, h) => {
    const mesh = new InstancedMesh(new BoxGeometry(u, h, u), mat, list.length);
    list.forEach(([x, z], i) => mesh.setMatrixAt(i, new Matrix4().makeTranslation(x, 0.115 + h / 2, z)));
    g.add(mesh);
  };
  relief(cubes, std(0xdcdcd8, 0.05, 0.55), 0.06);
  const eyeMat = new MeshStandardMaterial({ color: hex(RED), emissive: hex(RED), emissiveIntensity: 0.45 });
  relief(eye, eyeMat, 0.06);

  // six pixels wired to the chip, lit one by one on the way down
  const nodes = [0.55, -0.4, 0.7, -0.55, 0.45, -0.3].map((h, i) => {
    const a = (i / 6) * TURN + 0.5, end = new Vector3(Math.cos(a) * 2.35, h, Math.sin(a) * 2.35), start = new Vector3(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3);
    const mat = new MeshStandardMaterial({ color: hex(0x8b8d89), emissive: hex(RED), emissiveIntensity: 0, roughness: 0.5 });
    const cube = new Mesh(new BoxGeometry(0.15, 0.15, 0.15), mat);
    cube.position.copy(end); g.add(cube);
    const lineMat = new LineBasicMaterial({ color: hex(0x8b8d89), transparent: true, opacity: 0.6 });
    g.add(new Line(new BufferGeometry().setFromPoints(new QuadraticBezierCurve3(start, start.clone().lerp(end, 0.55).setY(h * 1.5), end).getPoints(24)), lineMat));
    return { mat, lineMat, cube };
  });
  return { g, eyeMat, nodes };
}

export function start(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = sRGBEncoding;
  const scene = new Scene(), camera = new PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 8;
  const { g, eyeMat, nodes } = build();
  scene.add(g, new AmbientLight(0xffffff, 0.75));
  const light = (i, x, y, z) => { const l = new DirectionalLight(0xffffff, i); l.position.set(x, y, z); scene.add(l); return l; };
  const key = light(0.75, 3, 5, 6); light(0.3, -5, 2, 2);

  const grey = hex(0x8b8d89), red = hex(RED), off = hex(0x3a1a15);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stops = [...document.querySelectorAll('[data-chip]')];
  let poses, tops, mx = 0, my = 0, sx = 0, sy = 0, now = null;

  function resize() {
    const w = innerWidth, h = innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    poses = w >= 900 ? WIDE : NARROW;
    // wide poses are drawn for 16:10; on narrower windows they close in towards the centre
    g.userData.squeeze = w >= 900 ? Math.min(1, w / h / 1.6) : 1;
    if (w < 900) poses = fit(poses, h);
    tops = stops.map((el) => el.getBoundingClientRect().top + scrollY);
  }

  // On phones the chip goes in the gap the text leaves, whatever the height of the browser bars:
  // under the hero text, and above the email at the end of the page.
  function fit(base, h) {
    const unit = (2 * camera.position.z * Math.tan(Math.PI / 8)) / h; // world units per pixel
    const into = (pose, top, bottom) => {
      const room = (bottom - top) * unit, wide = innerWidth * unit;
      return { ...pose, y: (h / 2 - (top + bottom) / 2) * unit, scale: Math.max(0.2, Math.min(pose.scale + 0.1, room / 5.3, wide / 5.3)) };
    };
    const out = { ...base }, line = document.querySelector('.hero p'), mail = document.querySelector('.mail');
    if (line) out.hero = into(base.hero, line.getBoundingClientRect().bottom + scrollY + 6, h - 6);
    if (mail) out.contact = into(base.contact, 20, mail.getBoundingClientRect().top + scrollY - (document.documentElement.scrollHeight - h) - 16);
    return out;
  }

  function target() {
    const h = innerHeight, end = document.documentElement.scrollHeight - h;
    let p = { ...poses[stops[0].dataset.chip] };
    for (let i = 1; i < stops.length; i++) {
      // from the moment the element enters until it reaches the top (or the page ends)
      const from = tops[i] - h, to = Math.min(tops[i], end), k = Math.max(0, Math.min(1, (scrollY - from) / Math.max(1, to - from)));
      if (k === 0) break;
      const e = k * k * (3 - 2 * k), b = poses[stops[i].dataset.chip];
      for (const key in p) p[key] += (b[key] - p[key]) * e;
    }
    return p;
  }

  function frame(ms) {
    const t = ms / 1000, want = target();
    if (!now || calm) now = want; else for (const k in want) now[k] += (want[k] - now[k]) * 0.11;
    sx += (mx - sx) * 0.06; sy += (my - sy) * 0.06;
    const gone = now.y > 5 || now.scale < 0.01;
    canvas.style.visibility = gone ? 'hidden' : '';
    if (gone) return;
    const sway = calm ? 0 : Math.sin(t * 0.5) * 0.16, q = g.userData.squeeze;
    g.position.set(now.x * q, now.y + (calm ? 0 : Math.sin(t * 1.1) * 0.06), 0);
    g.scale.setScalar(now.scale * (0.35 + 0.65 * q));
    g.rotation.set(now.rx + sy * 0.18, now.ry + sway + sx * 0.3, 0);
    key.position.x = 3 + sx * 4;
    const on = calm || t % 1.2 < 0.75;
    eyeMat.emissiveIntensity = on ? 0.45 : 0;
    eyeMat.color.copy(on ? red : off);
    nodes.forEach((n, i) => {
      const a = Math.max(0, Math.min(1, now.lit - i));
      n.mat.emissiveIntensity = a * 0.4; n.mat.color.copy(grey).lerp(red, a); n.lineMat.color.copy(grey).lerp(red, a);
      n.cube.rotation.y = calm ? 0 : t * 0.4 + i;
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
if (canvas) try { start(canvas); } catch (e) { canvas.remove(); /* no WebGL: the page reads the same without it */ }
