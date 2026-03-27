import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

const PANIC_ERRORS = [
  'MERGE CONFLICT in App.jsx',
  'Cannot read property of undefined',
  'npm ERR! 404 Not Found',
  'FATAL: port 3000 already in use',
  'git push REJECTED — force required',
];

function FloatingError({ text, index }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.position.x = Math.sin(t * 0.7 + index * 1.3) * 3;
      meshRef.current.position.y = Math.cos(t * 0.5 + index * 0.8) * 1.5 + 1;
      meshRef.current.position.z = Math.sin(t * 0.3 + index * 2) * 1.5;
      meshRef.current.rotation.z = Math.sin(t + index) * 0.3;
      meshRef.current.rotation.y = t * 0.2 + index;
    }
  });

  return (
    <group ref={meshRef}>
      <Html center transform style={{ width: '180px' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '8px',
          color: '#ff4757', background: 'rgba(255,71,87,0.1)',
          border: '1px solid rgba(255,71,87,0.4)', padding: '4px 8px',
          borderRadius: '3px', whiteSpace: 'nowrap',
          animation: 'shake 0.3s infinite',
        }}>
          ⚠ {text}
        </div>
      </Html>
    </group>
  );
}

function PanicScene({ mouseX, mouseY, scrollVelocity }) {
  const cameraShake = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    // Camera shake
    const t = state.clock.elapsedTime;
    state.camera.position.x = mouseX * 0.3 + Math.sin(t * 10) * 0.05;
    state.camera.position.y = 1 + mouseY * 0.2 + Math.cos(t * 8) * 0.03;
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 3, 3]} intensity={0.5} color="#ff4757" />
      <pointLight position={[-3, 2, 2]} intensity={0.3} color="#ff6b6b" />

      {/* Floating errors */}
      {PANIC_ERRORS.map((err, i) => (
        <FloatingError key={i} text={err} index={i} />
      ))}

      {/* Clock */}
      <Float speed={1} floatIntensity={0.2}>
        <Html center transform position={[0, 3, -1]} style={{ width: '120px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '22px',
            color: '#ff4757', textAlign: 'center', fontWeight: 'bold',
            animation: 'pulse 0.5s infinite', textShadow: '0 0 20px rgba(255,71,87,0.5)',
          }}>
            00:45:00
          </div>
        </Html>
      </Float>

      {/* Progress bar */}
      <Html center transform position={[0, -2, 0]} style={{ width: '200px' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
          color: '#ff4757', textAlign: 'center',
        }}>
          INTEGRATING... <span style={{ color: '#ffb347' }}>3%</span>
          <div style={{
            width: '100%', height: '4px', background: '#1a0000',
            borderRadius: '2px', marginTop: '4px', overflow: 'hidden',
          }}>
            <div style={{
              width: '3%', height: '100%', background: '#ff4757',
              animation: 'pulse 1s infinite',
            }} />
          </div>
        </div>
      </Html>

      {/* Avatar panicking */}
      <group position={[0, -0.5, 2]} scale={0.7}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="panic" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.6} />
        <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.003, 0.003)} />
      </EffectComposer>
    </>
  );
}

export default function Chapter09({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch09-anim'), {
        scale: 0.8, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-09" style={{ background: 'linear-gradient(180deg, #0d1117 0%, #1a0000 50%, #0d1117 100%)' }}>
      <div className="chapter-bg-number right">09</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
          <PanicScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch09-anim chapter-tag" style={{ borderColor: '#ff1744', color: '#ff1744', background: 'rgba(255,23,68,0.1)', animation: 'shake 0.5s infinite' }}>
            Chapter 09
          </div>
          <h2 className="ch09-anim chapter-title" style={{ background: 'linear-gradient(135deg, #ff1744, #ff4757)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Integration Panic
          </h2>
          <p className="ch09-anim chapter-description">
            Four independent codebases with four conflicting package.json files.
            The merge conflicts are now the main attraction. The timer reads 45 minutes.
            Integration progress: <code>3%</code>.
          </p>
          <div className="ch09-anim" style={{
            marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
            color: '#ff4757', lineHeight: 2,
          }}>
            {PANIC_ERRORS.slice(0, 3).map((err, i) => (
              <div key={i}>⚠ {err}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
