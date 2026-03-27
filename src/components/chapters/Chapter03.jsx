import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

const ERROR_MESSAGES = [
  { text: 'TypeError: undefined is not a function', color: '#ff4757' },
  { text: 'SyntaxError: Unexpected token }', color: '#ff6b35' },
  { text: 'ReferenceError: x is not defined', color: '#ffb347' },
  { text: 'RangeError: Maximum call stack exceeded', color: '#ff69b4' },
];

function ErrorBox({ message, color, index }) {
  const meshRef = useRef();
  const angle = (index / ERROR_MESSAGES.length) * Math.PI * 2;
  const radius = 2 + Math.random() * 1.5;

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.position.x = Math.cos(angle + t * 0.3) * radius;
      meshRef.current.position.y = Math.sin(t * 0.5 + index) * 0.5;
      meshRef.current.position.z = Math.sin(angle + t * 0.3) * radius * 0.5;
      meshRef.current.rotation.y = t * 0.2 + index;
      meshRef.current.rotation.z = Math.sin(t + index) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <boxGeometry args={[2, 0.8, 0.05]} />
        <meshStandardMaterial color="#1a1a2e" emissive={color} emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[2.1, 0.9, 0.02]} />
        <meshStandardMaterial color={color} transparent opacity={0.3} />
      </mesh>
      <Html center transform position={[0, 0, 0.04]} style={{ width: '200px' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '9px',
          color, textAlign: 'center', fontWeight: 'bold',
        }}>
          ⚠ {message}
        </div>
      </Html>
    </group>
  );
}

function ErrorExplosionScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ff4757" />

      {/* Fixed checkmark that appears first */}
      <Float speed={1} floatIntensity={0.2}>
        <group position={[0, 2, -1]}>
          <Html center transform style={{ width: '180px' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '14px',
              color: '#00ff88', textAlign: 'center', fontWeight: 'bold',
              textDecoration: 'line-through', opacity: 0.5,
            }}>
              FIXED ✓
            </div>
          </Html>
        </group>
      </Float>

      {/* Exploding error boxes */}
      {ERROR_MESSAGES.map((err, i) => (
        <ErrorBox key={i} message={err.text} color={err.color} index={i} />
      ))}

      {/* Avatar */}
      <group position={[0, -1, 1.5]} scale={0.8}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="horrified" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.6} />
      </EffectComposer>
    </>
  );
}

export default function Chapter03({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.ch03-anim'), {
        scale: 0, opacity: 0, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-03" style={{ background: 'rgba(255,0,0,0.02)' }}>
      <div className="chapter-bg-number right">03</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ErrorExplosionScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch03-anim chapter-tag" style={{ borderColor: '#ff4757', color: '#ff4757', background: 'rgba(255,71,87,0.1)' }}>Chapter 03</div>
          <h2 className="ch03-anim chapter-title" style={{ background: 'linear-gradient(135deg, #ff4757, #ff6b35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Buy One Error, Get Four Free
          </h2>
          <p className="ch03-anim chapter-description">
            You fixed the bug. Congratulations! Here are four new ones as a reward.
            The console is now a Christmas tree of red, orange, yellow, and pink.
          </p>
          <div className="ch03-anim" style={{ display: 'flex', gap: '8px', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            {ERROR_MESSAGES.map((e, i) => (
              <span key={i} style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.7rem', padding: '4px 10px',
                background: `${e.color}15`, border: `1px solid ${e.color}44`,
                borderRadius: '4px', color: e.color,
              }}>⚠ Error #{i + 1}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
