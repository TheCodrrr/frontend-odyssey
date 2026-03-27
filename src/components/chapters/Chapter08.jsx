import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import * as THREE from 'three';

function MiniDeveloper({ position, screenContent, color = '#2d3748' }) {
  return (
    <group position={position}>
      {/* Body */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.35, 0.5, 0.25]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.22]} />
        <meshStandardMaterial color="#ffcc99" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.05, 0.72, 0.12]}>
        <boxGeometry args={[0.04, 0.04, 0.01]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.05, 0.72, 0.12]}>
        <boxGeometry args={[0.04, 0.04, 0.01]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
      </mesh>
      {/* Laptop */}
      <group position={[0, 0.1, 0.35]}>
        <mesh>
          <boxGeometry args={[0.5, 0.03, 0.35]} />
          <meshStandardMaterial color="#444" metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.2, -0.16]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.48, 0.3, 0.02]} />
          <meshStandardMaterial color="#111" emissive="#112233" emissiveIntensity={0.2} />
        </mesh>
        <Html center transform position={[0, 0.2, -0.14]} rotation={[0.3, 0, 0]} style={{ width: '60px' }}>
          <div style={{ fontFamily: 'monospace', fontSize: '5px', color: '#00ff88', textAlign: 'center' }}>
            {screenContent}
          </div>
        </Html>
      </group>
    </group>
  );
}

function HackathonScene({ mouseX, mouseY }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseX * 0.2 + state.clock.elapsedTime * 0.05,
        0.02
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 3]} intensity={0.6} color="#ffffff" />
      <pointLight position={[3, 2, -2]} intensity={0.3} color="#4488ff" />

      <group ref={groupRef}>
        {/* Table */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[2, 2, 0.08, 8]} />
          <meshStandardMaterial color="#3d2b1f" roughness={0.7} />
        </mesh>
        {/* Table leg */}
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 1.5, 8]} />
          <meshStandardMaterial color="#2a1f14" />
        </mesh>

        {/* 4 developers around table */}
        <MiniDeveloper position={[0, 0, 1.5]} screenContent="< div />" color="#2d3748" />
        <MiniDeveloper position={[1.5, 0, 0]} screenContent="$ npm run" color="#4a2d2d" />
        <MiniDeveloper position={[0, 0, -1.5]} screenContent="import pd" color="#2d4a2d" />
        <MiniDeveloper position={[-1.5, 0, 0]} screenContent="🎥 cam_on" color="#2d2d4a" />

        {/* Countdown timer */}
        <Float speed={1} floatIntensity={0.3}>
          <Html center transform position={[0, 2.5, 0]} style={{ width: '150px' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '20px',
              color: '#00ff88', textAlign: 'center', fontWeight: 'bold',
              textShadow: '0 0 20px rgba(0,255,136,0.5)',
            }}>
              01:00:00
            </div>
          </Html>
        </Float>

        {/* Invisible walls between laptops */}
        {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((rot, i) => (
          <mesh key={i} position={[Math.cos(rot + Math.PI / 4) * 0.8, 0.5, Math.sin(rot + Math.PI / 4) * 0.8]} rotation={[0, rot + Math.PI / 4, 0]}>
            <planeGeometry args={[0.02, 1.5]} />
            <meshStandardMaterial color="#ff4757" transparent opacity={0.1} emissive="#ff4757" emissiveIntensity={0.2} />
          </mesh>
        ))}
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} intensity={0.4} />
      </EffectComposer>
    </>
  );
}

export default function Chapter08({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch08-anim'), {
        y: 80, opacity: 0, stagger: 0.2, duration: 1, ease: 'back.out(1.3)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-08">
      <div className="chapter-bg-number left">08</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [2, 3, 4], fov: 45 }}>
          <HackathonScene mouseX={mouseX} mouseY={mouseY} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch08-anim chapter-tag">Chapter 08</div>
          <h2 className="ch08-anim chapter-title">Hackathon: 4 Devs, 4 Laptops</h2>
          <p className="ch08-anim chapter-description">
            The team assembles. Four developers, four laptops, one table, and zero coordination.
            One does frontend, one runs the terminal, one opens Jupyter, and one is on a
            video call pretending to help.
          </p>
          <div className="ch08-anim" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '1.5rem',
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
          }}>
            {['🎨 Frontend UI', '💻 Terminal', '📊 Jupyter', '📹 "Helping"'].map((role, i) => (
              <div key={i} style={{
                padding: '6px 10px', background: 'rgba(0,255,136,0.05)',
                border: '1px solid rgba(0,255,136,0.15)', borderRadius: '4px', color: '#8b949e',
              }}>{role}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
