import { useRef, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function GlowingTorus() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[1.5, 0.06, 16, 100]} />
      <meshStandardMaterial
        color="#00ff88"
        emissive="#00ff88"
        emissiveIntensity={0.6}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function FooterScene({ mouseX, mouseY }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 3, 3]} intensity={0.5} color="#00ff88" />

      <GlowingTorus />

      <group position={[3, -0.5, 1]} scale={0.5}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="confident" scrollVelocity={0} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.8} />
      </EffectComposer>
    </>
  );
}

export default function Footer({ mouseX = 0, mouseY = 0 }) {
  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <footer
      id="footer"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 3D Torus */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <FooterScene mouseX={mouseX} mouseY={mouseY} />
        </Canvas>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: false, amount: 0.5 }}
        >
          {/* Code loop */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.8rem, 2vw, 1.2rem)',
              color: '#00ff88',
              marginBottom: '2rem',
              lineHeight: 2,
              textShadow: '0 0 20px rgba(0,255,136,0.3)',
            }}
          >
            <span style={{ color: '#ff79c6' }}>while</span>(
            <span style={{ color: '#f1fa8c' }}>true</span>) {'{\n'}
            <br />
            &nbsp;&nbsp;<span style={{ color: '#8be9fd' }}>learn</span>();
            <br />
            &nbsp;&nbsp;<span style={{ color: '#8be9fd' }}>forget</span>();
            <br />
            &nbsp;&nbsp;<span style={{ color: '#8be9fd' }}>repeat</span>();
            <br />
            {'}'}
          </div>

          {/* Tagline */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #e6edf3, #00ff88)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
            }}
          >
            The Infinite Loop of a Developer's Life
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: '#8b949e',
              maxWidth: '500px',
              margin: '0 auto 2rem',
            }}
          >
            Every bug is a lesson. Every all-nighter is a story. Every reset is a new beginning.
          </p>

          {/* Restart button */}
          <motion.button
            onClick={handleScrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="interactive"
            data-hoverable
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              color: '#00ff88',
              background: 'rgba(0, 255, 136, 0.08)',
              border: '2px solid rgba(0, 255, 136, 0.4)',
              padding: '12px 32px',
              borderRadius: '8px',
              cursor: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 0 20px rgba(0, 255, 136, 0.1)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(0, 255, 136, 0.15)';
              e.target.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(0, 255, 136, 0.08)';
              e.target.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.1)';
            }}
          >
            ↻ Reboot Developer.exe
          </motion.button>
        </motion.div>

        {/* Credits */}
        <div
          style={{
            marginTop: '4rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: '#30363d',
          }}
        >
          Built with React + Three.js + GSAP + Framer Motion + Lenis
          <br />
          <span style={{ color: '#484f58' }}>The Life of a Developer © 2024</span>
        </div>
      </div>
    </footer>
  );
}
