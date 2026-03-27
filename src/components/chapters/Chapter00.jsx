import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

/* Matrix rain column */
function MatrixRain({ count = 30 }) {
  const meshRefs = useRef([]);

  const columns = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (i - count / 2) * 0.5,
      speed: 0.5 + Math.random() * 2,
      chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789{}[]();:=></',
      offset: Math.random() * 10,
    }));
  }, [count]);

  return (
    <group position={[0, 0, -3]}>
      {columns.map((col, i) => (
        <MatrixColumn key={i} {...col} />
      ))}
    </group>
  );
}

function MatrixColumn({ x, speed, offset }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = ((state.clock.elapsedTime * speed + offset) % 10) - 5;
    }
  });

  const blocks = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        y: -i * 0.6,
        opacity: 1 - i * 0.12,
      })),
    []
  );

  return (
    <group ref={groupRef} position={[x, 0, 0]}>
      {blocks.map((b, i) => (
        <mesh key={i} position={[0, b.y, 0]}>
          <boxGeometry args={[0.3, 0.4, 0.02]} />
          <meshStandardMaterial
            color="#00ff88"
            transparent
            opacity={b.opacity * 0.4}
            emissive="#00ff88"
            emissiveIntensity={b.opacity * 0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

/* BIOS boot screen */
function BootScreen() {
  return (
    <Html center transform position={[0, 0, 0.5]} style={{ width: '500px' }}>
      <div
        style={{
          background: '#000',
          border: '1px solid #00ff88',
          borderRadius: '8px',
          padding: '24px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#00ff88',
          lineHeight: '1.8',
          boxShadow: '0 0 40px rgba(0, 255, 136, 0.15)',
          minHeight: '300px',
        }}
      >
        <div style={{ marginBottom: '12px', color: '#555' }}>
          ═══════════════════════════════════════
        </div>
        <div className="boot-line">{'>'} BIOS v4.2.0 — DEVELOPER EDITION</div>
        <div className="boot-line">{'>'} CPU: Brain.js — Overcaffeinated Mode</div>
        <div className="boot-line">{'>'} RAM: 8GB (4GB used by Chrome tabs)</div>
        <div className="boot-line">{'>'} GPU: Imagination RTX 4090</div>
        <div style={{ marginTop: '12px' }}>
          <span style={{ color: '#ffb347' }}>⟩</span> Initializing developer mode...
        </div>
        <div style={{ marginTop: '8px' }}>
          <span style={{ color: '#ffb347' }}>⟩</span> Loading Stack Overflow bookmarks...{' '}
          <span style={{ color: '#00ff88' }}>■■■■■■■■■■</span> 100%
        </div>
        <div>
          <span style={{ color: '#ffb347' }}>⟩</span> Loading coffee dependencies......{' '}
          <span style={{ color: '#00ff88' }}>■■■■■■■■■■</span> 100%
        </div>
        <div>
          <span style={{ color: '#ffb347' }}>⟩</span> Loading imposter syndrome......{' '}
          <span style={{ color: '#ff4757' }}>■■■■■■■■■■</span> ∞%
        </div>
        <div style={{ marginTop: '16px', animation: 'pulse 1s infinite' }}>
          <span style={{ color: '#fff' }}>█</span> SYSTEM READY. Press SCROLL to begin.
        </div>
      </div>
    </Html>
  );
}

function Scene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00ff88" />
      <pointLight position={[-5, 5, 5]} intensity={0.3} color="#4488ff" />

      <MatrixRain count={25} />
      <BootScreen />

      <group position={[3, -0.5, 1]}>
        <DeveloperAvatar
          mouseX={mouseX}
          mouseY={mouseY}
          emotion="confident"
          scrollVelocity={scrollVelocity}
        />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={0.5} />
      </EffectComposer>
    </>
  );
}

export default function Chapter00({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.ch00-anim'), {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-00">
      <div className="chapter-bg-number left">00</div>

      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
          <Scene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>

      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="ch00-anim chapter-tag">Chapter 00</div>
          <h2 className="ch00-anim chapter-title">Initialize Developer.exe</h2>
          <p className="ch00-anim chapter-description">
            Booting up the system. Loading dependencies, configuring the environment,
            and preparing for the journey ahead. Every developer starts with a blank
            terminal and <code>dreams.compile()</code>.
          </p>
          <div className="ch00-anim speech-bubble">
            <span style={{ color: '#ffb347' }}>$</span> ./start_career.sh --mode=optimistic
          </div>
        </motion.div>
      </div>
    </section>
  );
}
