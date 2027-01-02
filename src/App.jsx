import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import ChipScene from './three/ChipScene';
import { SceneContext, useScene } from './sceneContext';
import { setLenis } from './scroll';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import Projects from './components/Projects';
import Reveal from './components/Reveal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProximityLight from './components/ProximityLight';
import TopControls from './components/TopControls';
import { useLang } from './i18n';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cross-section choreography: the chip travels, rotates and scales as the
 * page scrolls. Each pose tween is scrubbed against the next section's
 * approach; and lights its nodes one by one. The pinned interior of Reveal owns its own scrub.
 */
function Director() {
  const scene = useScene();

  useLayoutEffect(() => {
    if (!scene) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(scene.state, { x: 3.4, y: 2.4, scale: 0.4, activation: 5, spin: 0 });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      { isDesktop: '(min-width: 900px)', isMobile: '(max-width: 899px)' },
      (ctx) => {
        const { isDesktop } = ctx.conditions;

        // One fully-specified pose per section. Every tween is a fromTo
        // between consecutive poses, so the chip's position is deterministic
        // at any scroll offset in either direction (no first-play snapshot
        // jumps between sections).
        const poses = isDesktop
          ? [
              ['#hero',     { x: 2.3,  y: -0.1,  rx: 0.5,  ry: -0.55, scale: 1.05, activation: 0.4 }],
              ['#research', { x: 2.9,  y: 2.5,   rx: 0.45, ry: 2.2,   scale: 0.42, activation: 2 }],
              ['#projects', { x: 2.9,  y: 2.5,   rx: 0.5,  ry: 4.2,   scale: 0.42, activation: 4 }],
              ['#about',    { x: 2.9,  y: 2.4,   rx: 0.55, ry: 6.4,   scale: 0.45, activation: 5 }],
              ['#reveal',   { x: 0,    y: 0,     rx: 0.85, ry: 8.2,   scale: 1.45, activation: 6 }],
              ['#contact',  { x: 0,    y: -0.15, rx: 0.5,  ry: 9.4,   scale: 0.7,  activation: 6 }],
            ]
          : [
              ['#hero',     { x: 1.1, y: 2.0,   rx: 0.55, ry: -0.4, scale: 0.34, activation: 0.4 }],
              ['#research', { x: 1.1, y: 2.7,   rx: 0.5,  ry: 2.2,  scale: 0.24, activation: 2 }],
              ['#projects', { x: 1.1, y: 2.7,   rx: 0.5,  ry: 4.2,  scale: 0.24, activation: 4 }],
              ['#about',    { x: 1.1, y: 2.7,   rx: 0.55, ry: 6.4,  scale: 0.24, activation: 5 }],
              ['#reveal',   { x: 0,   y: 0,     rx: 0.85, ry: 8.2,  scale: 0.95, activation: 6 }],
              ['#contact',  { x: 0,   y: -0.15, rx: 0.5,  ry: 9.4,  scale: 0.7,  activation: 6 }],
            ];

        const AWAY = 5.2; // above the viewport
        const leaves = ([id]) => id === '#research' || id === '#projects';

        gsap.set(scene.state, { ...poses[0][1] });

        for (let i = 1; i < poses.length; i++) {
          const from = leaves(poses[i - 1]) ? { ...poses[i - 1][1], y: AWAY } : poses[i - 1][1];
          gsap.fromTo(scene.state, from, {
            ...poses[i][1],
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: poses[i][0], start: 'top bottom', end: 'top top', scrub: 0.6 },
          });
          // once the heading has gone, the chip goes with it and leaves the list alone
          if (leaves(poses[i])) {
            gsap.fromTo(scene.state, { y: poses[i][1].y }, {
              y: AWAY,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: poses[i][0], start: 'top top', end: () => '+=' + window.innerHeight * 0.4, scrub: 0.6 },
            });
          }
        }

        gsap.to(scene.state, {
          spin: 0.22,
          immediateRender: false,
          scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top top', scrub: 0.6 },
        });
      }
    );

    return () => mm.revert();
  }, [scene]);

  return null;
}

export default function App() {
  const canvasRef = useRef(null);
  const [scene, setScene] = useState(null);
  const { t } = useLang();

  useLayoutEffect(() => {
    // Three.js loads after the content: the page is readable before the chip exists.
    let chipScene = null;
    let disposed = false;
    import('./three/ChipScene').then(({ default: ChipScene }) => {
      if (disposed) return;
      chipScene = new ChipScene(canvasRef.current);
      setScene(chipScene);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMove = (e) =>
      chipScene?.setMouse(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    const onResize = () => chipScene?.resize();
    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', onResize);

    // anchor links ride the smooth scroll
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.3 });
      // the skip link has to move focus too, not only the scroll position
      if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      disposed = true;
      chipScene?.dispose();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <SceneContext.Provider value={scene}>
      {/* The chip floats above section backgrounds (z-0) and below content (z-20) */}
      <canvas ref={canvasRef} className="fixed inset-0 z-10 h-full w-full pointer-events-none" />
      <div className="grain" aria-hidden="true" />
      <a href="#main" className="absolute left-4 -top-16 z-50 bg-panel px-4 py-2.5 font-display text-sm font-semibold text-white focus:top-4">
        {t.skip}
      </a>
      <TopControls />
      <main id="main" tabIndex={-1} className="relative outline-none">
          <Hero />
          <Research />
          <Projects />
          <About />
          <Reveal />
          <Contact />
          <Footer />
          <Director />
          <ProximityLight />
          <BackToTop />
      </main>
    </SceneContext.Provider>
  );
}
