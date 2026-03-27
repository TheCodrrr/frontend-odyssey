import { useEffect, useRef, useState, Suspense, lazy, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { motion, AnimatePresence } from 'framer-motion';

import CustomCursor from './components/Cursor/CustomCursor';
import Timeline from './components/Timeline/Timeline';
import ParticleField from './components/Background/ParticleField';
import useMousePosition from './hooks/useMousePosition';
import useScrollVelocity from './hooks/useScrollVelocity';
import useChapterDetection from './hooks/useChapterDetection';
import './index.css';

// Lazy load chapters
const Chapter00 = lazy(() => import('./components/chapters/Chapter00'));
const Chapter01 = lazy(() => import('./components/chapters/Chapter01'));
const Chapter02 = lazy(() => import('./components/chapters/Chapter02'));
const Chapter03 = lazy(() => import('./components/chapters/Chapter03'));
const Chapter04 = lazy(() => import('./components/chapters/Chapter04'));
const Chapter05 = lazy(() => import('./components/chapters/Chapter05'));
const Chapter06 = lazy(() => import('./components/chapters/Chapter06'));
const Chapter07 = lazy(() => import('./components/chapters/Chapter07'));
const Chapter08 = lazy(() => import('./components/chapters/Chapter08'));
const Chapter09 = lazy(() => import('./components/chapters/Chapter09'));
const Chapter10 = lazy(() => import('./components/chapters/Chapter10'));
const Chapter11 = lazy(() => import('./components/chapters/Chapter11'));
const Chapter12 = lazy(() => import('./components/chapters/Chapter12'));
const Footer = lazy(() => import('./components/Footer/Footer'));

gsap.registerPlugin(ScrollTrigger);

/* Background color map per chapter */
const BG_COLORS = {
  0: '#0d1117',
  1: '#0d1117',
  2: '#0d1117',
  3: '#12080b',
  4: '#1a1000',
  5: '#1a0a00',
  6: '#0d1117',
  7: '#0d1117',
  8: '#0d1117',
  9: '#1a0005',
  10: '#0d1117',
  11: '#0d1117',
  12: '#0d1117',
};

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', color: '#00ff88' }}>
        {'>'} Loading developer.exe...
      </div>
      <div className="loading-bar-container">
        <div className="loading-bar" />
      </div>
      <div className="loading-text">Initializing components...</div>
    </div>
  );
}

function ChapterFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#484f58',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
      }}
    >
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading chapter...
      </motion.div>
    </div>
  );
}

export default function App() {
  const { position: mousePos, normalized: mouseNorm } = useMousePosition();
  const { velocity, progress } = useScrollVelocity();
  const currentChapter = useChapterDetection(13);
  const [isLoaded, setIsLoaded] = useState(false);
  const bgRef = useRef(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.1,
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Loading delay
    setTimeout(() => setIsLoaded(true), 1500);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  // Background color transitions based on chapter
  useEffect(() => {
    const targetColor = BG_COLORS[currentChapter] || '#0d1117';
    gsap.to(document.body, {
      backgroundColor: targetColor,
      duration: 1,
      ease: 'power2.inOut',
    });
  }, [currentChapter]);

  const mouseX = mouseNorm.x;
  const mouseY = mouseNorm.y;

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="loading"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoadingScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Cursor */}
      <CustomCursor currentChapter={currentChapter} />

      {/* Background 3D Particles — fixed behind everything */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      >
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <ParticleField count={150} />
        </Canvas>
      </div>

      {/* Timeline */}
      <Timeline currentChapter={currentChapter} progress={progress} />

      {/* Main Content */}
      <main
        style={{
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Hero / Title */}
        <section
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: '#00ff88',
                marginBottom: '1.5rem',
                letterSpacing: '4px',
              }}
            >
              {'>'} SCROLL TO BEGIN
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                fontWeight: 900,
                lineHeight: 1,
                marginBottom: '1.5rem',
                background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 50%, #4488ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              The Life of a
              <br />
              Developer
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                color: '#8b949e',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: 1.6,
              }}
            >
              A cinematic journey through bugs, coffee, all-nighters, and the eternal
              loop of <span style={{ color: '#00ff88', fontFamily: 'var(--font-mono)' }}>learn(); forget(); repeat();</span>
            </p>

            {/* Scroll indicator */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ marginTop: '3rem', color: '#484f58', fontSize: '1.5rem' }}
            >
              ↓
            </motion.div>
          </motion.div>
        </section>

        {/* Chapters */}
        <Suspense fallback={<ChapterFallback />}>
          <Chapter00 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter01 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter02 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter03 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter04 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter05 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter06 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter07 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter08 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter09 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter10 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter11 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>
        <Suspense fallback={<ChapterFallback />}>
          <Chapter12 mouseX={mouseX} mouseY={mouseY} scrollVelocity={velocity} />
        </Suspense>

        {/* Footer */}
        <Suspense fallback={<ChapterFallback />}>
          <Footer mouseX={mouseX} mouseY={mouseY} />
        </Suspense>
      </main>
    </>
  );
}
