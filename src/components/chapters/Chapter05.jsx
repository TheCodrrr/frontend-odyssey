import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function LightBulb({ position }) {
  const lightRef = useRef();
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
    }
  });
  return (
    <Float speed={1} floatIntensity={0.3}>
      <group position={position}>
        <mesh>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#fff9c4" emissive="#ffeb3b" emissiveIntensity={0.8} transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 0.1, 8]} />
          <meshStandardMaterial color="#888" metalness={0.8} />
        </mesh>
        <pointLight ref={lightRef} position={[0, 0, 0]} intensity={1.5} distance={5} color="#ffeb3b" />
      </group>
    </Float>
  );
}

function SunriseScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.3} color="#ff9944" />
      <pointLight position={[5, 3, -3]} intensity={1} color="#ff6b35" />
      <pointLight position={[-3, 2, 3]} intensity={0.3} color="#ffb347" />

      {/* Sunrise glow background */}
      <mesh position={[0, 0, -5]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1a0a00" emissive="#ff6b35" emissiveIntensity={0.1} />
      </mesh>

      <LightBulb position={[0, 2.5, 0]} />

      {/* Monitor with file explorer */}
      <group position={[0, 0, -1]}>
        <mesh>
          <boxGeometry args={[2, 1.3, 0.05]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <Html center transform position={[0, 0, 0.04]} style={{ width: '280px' }}>
          <div style={{
            background: '#1e1e1e', padding: '12px', fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px', borderRadius: '4px', lineHeight: 1.8,
          }}>
            <div style={{ color: '#888', borderBottom: '1px solid #333', paddingBottom: '6px', marginBottom: '6px' }}>📁 File Explorer</div>
            <div style={{ color: '#e6edf3' }}>📄 assignment_final.py</div>
            <div style={{ color: '#ff4757', textDecoration: 'underline', animation: 'shake 0.5s infinite' }}>
              📄 assignment_final_FINAL_v2.py ← <span style={{ fontWeight: 'bold' }}>WRONG FILE</span>
            </div>
            <div style={{ color: '#555' }}>📄 assignment_final_REAL.py</div>
            <div style={{ color: '#555' }}>📄 assignment_final_REAL_v2_USE_THIS.py</div>
          </div>
        </Html>
      </group>

      {/* Avatar shocked */}
      <group position={[-2, -0.5, 1]} scale={0.7}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="shocked" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.8} />
      </EffectComposer>
    </>
  );
}

export default function Chapter05({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch05-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-05" style={{ background: 'linear-gradient(180deg, #1a0a00 0%, #0d1117 100%)' }}>
      <div className="chapter-bg-number right">05</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
          <SunriseScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch05-anim chapter-tag" style={{ borderColor: '#ff6b35', color: '#ff6b35', background: 'rgba(255,107,53,0.1)' }}>Chapter 05</div>
          <h2 className="ch05-anim chapter-title" style={{ background: 'linear-gradient(135deg, #ff6b35, #ffb347)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            The Wrong File
          </h2>
          <p className="ch05-anim chapter-description">
            Sunrise. Eureka moment. You found the bug! It was in the wrong file the entire time.
            You've been debugging <code>assignment_final_FINAL_v2.py</code> when the real code was in
            <code>assignment_final_REAL_v2_USE_THIS.py</code>.
          </p>
          <div className="ch05-anim speech-bubble" style={{ borderColor: '#ff6b35' }}>
            💡 "It was the wrong file this whole time..."
          </div>
        </motion.div>
      </div>
    </section>
  );
}
