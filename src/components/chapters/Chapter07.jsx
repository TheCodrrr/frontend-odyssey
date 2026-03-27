import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function AssignmentPaper({ position }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <group position={position}>
        <mesh>
          <boxGeometry args={[1.2, 1.5, 0.02]} />
          <meshStandardMaterial color="#fffef0" />
        </mesh>
        <Html center transform position={[0, 0, 0.02]} style={{ width: '120px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '8px',
            color: '#333', lineHeight: 1.5, padding: '8px',
          }}>
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>ASSIGNMENT #4</div>
            <div style={{ color: '#888', fontSize: '7px' }}>Data Structures Lab</div>
            <div style={{
              color: '#ff4757', fontWeight: 'bold', fontSize: '10px',
              marginTop: '8px', border: '2px solid #ff4757',
              padding: '3px', textAlign: 'center', transform: 'rotate(-5deg)',
            }}>
              DUE IN 2 HOURS
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

function HeistScene({ mouseX, mouseY, scrollVelocity }) {
  const avatarRef = useRef();
  
  useFrame((state) => {
    if (avatarRef.current) {
      // Sneaky head scan animation
      avatarRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 3, 2]} intensity={0.5} color="#ffdd88" />
      <spotLight position={[0, 4, 3]} angle={0.4} penumbra={0.5} intensity={1} color="#fff5dd" />

      {/* Laptop */}
      <group position={[0, -0.3, 0]}>
        {/* Base */}
        <mesh rotation={[-0.1, 0, 0]}>
          <boxGeometry args={[1.5, 0.06, 1]} />
          <meshStandardMaterial color="#333" metalness={0.4} />
        </mesh>
        {/* Screen */}
        <mesh position={[0, 0.6, -0.45]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[1.4, 0.9, 0.03]} />
          <meshStandardMaterial color="#111" emissive="#112233" emissiveIntensity={0.2} />
        </mesh>
        <Html center transform position={[0, 0.6, -0.43]} rotation={[0.3, 0, 0]} style={{ width: '200px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '9px',
            color: '#e6edf3', lineHeight: 1.6, padding: '8px',
            background: '#0d1117',
          }}>
            <div style={{ color: '#555' }}>// rename_strategy.js</div>
            <div><span style={{ color: '#ff79c6' }}>const</span> name = doc.author;</div>
            <div>doc.author = <span style={{ color: '#f1fa8c' }}>"My Name"</span>;</div>
            <div><span style={{ color: '#555' }}>// plagiarism: </span><span style={{ color: '#00ff88' }}>0%</span></div>
            <div style={{ color: '#555' }}>// (suspiciously low)</div>
          </div>
        </Html>
      </group>

      <AssignmentPaper position={[2, 0.5, 0.5]} />

      {/* Bed in background */}
      <mesh position={[-3, -1, -2]}>
        <boxGeometry args={[2, 0.5, 3]} />
        <meshStandardMaterial color="#2a2a40" />
      </mesh>

      {/* Avatar sneaky */}
      <group ref={avatarRef} position={[-1.5, -0.3, 1.5]} scale={0.65}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="sneaky" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} intensity={0.3} />
        <Vignette eskil={false} offset={0.3} darkness={0.8} />
      </EffectComposer>
    </>
  );
}

export default function Chapter07({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch07-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-07">
      <div className="chapter-bg-number right">07</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 4], fov: 50 }}>
          <HeistScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch07-anim chapter-tag" style={{ borderColor: '#ffb347', color: '#ffb347', background: 'rgba(255,179,71,0.1)' }}>Chapter 07</div>
          <h2 className="ch07-anim chapter-title" style={{ background: 'linear-gradient(135deg, #ffb347, #ff6b35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            The Assignment Heist
          </h2>
          <p className="ch07-anim chapter-description">
            Due in 2 hours. The PDF is open. The name field is highlighted. 
            The ctrl+H shortcut has never been used more efficiently. 
            Plagiarism checker reads: <code>0% (suspiciously low)</code>.
          </p>
          <div className="ch07-anim" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: '1rem',
            color: '#ffb347', background: 'rgba(255,179,71,0.05)', border: '1px solid rgba(255,179,71,0.2)',
            padding: '8px 12px', borderRadius: '6px', display: 'inline-block',
          }}>
            👀 Plagiarism: <span style={{ color: '#00ff88' }}>0%</span> <span style={{ color: '#555' }}>(suspiciously low)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
