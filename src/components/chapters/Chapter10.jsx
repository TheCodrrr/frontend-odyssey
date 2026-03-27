import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function Confetti({ count = 30, side = 'left' }) {
  const ref = useRef();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const confettiColors = [
    [0, 1, 0.53], // green
    [1, 0.84, 0], // gold
    [0, 0.6, 1],  // blue
    [1, 0.3, 0.5], // pink
  ];

  for (let i = 0; i < count; i++) {
    const xOffset = side === 'left' ? -3 : 3;
    positions[i * 3] = xOffset + (Math.random() - 0.5) * 4;
    positions[i * 3 + 1] = Math.random() * 5 - 1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    const c = confettiColors[i % confettiColors.length];
    colors[i * 3] = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];
  }

  useFrame((state) => {
    if (ref.current) {
      const posArr = ref.current.geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        posArr[i * 3 + 1] -= 0.02;
        if (posArr[i * 3 + 1] < -2) posArr[i * 3 + 1] = 4;
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.15} vertexColors sizeAttenuation transparent opacity={side === 'right' ? 0.3 : 1} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Scoreboard({ position }) {
  return (
    <Float speed={1} floatIntensity={0.2}>
      <Html center transform position={position} style={{ width: '220px' }}>
        <div style={{
          background: 'rgba(13, 17, 23, 0.95)', border: '1px solid #30363d',
          borderRadius: '8px', padding: '12px', fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px', color: '#e6edf3',
        }}>
          <div style={{ color: '#00ff88', fontWeight: 'bold', marginBottom: '8px', textAlign: 'center' }}>
            📊 SCOREBOARD
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span>Technical</span><span style={{ color: '#00ff88' }}>9/10</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span>Innovation</span><span style={{ color: '#00ff88' }}>8/10</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span>PPT</span><span style={{ color: '#ff4757' }}>N/A</span>
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginTop: '8px',
            paddingTop: '8px', borderTop: '1px solid #30363d', fontWeight: 'bold',
          }}>
            <span>Result</span><span style={{ color: '#ff4757', animation: 'pulse 1s infinite' }}>❌ DISQUALIFIED</span>
          </div>
        </div>
      </Html>
    </Float>
  );
}

function SubmissionScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[-3, 3, 3]} intensity={0.5} color="#00ff88" />
      <pointLight position={[3, 3, 3]} intensity={0.3} color="#666" />

      {/* Left: celebration */}
      <Confetti count={40} side="left" />
      <Html center transform position={[-3, 1.5, 0]} style={{ width: '150px' }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '16px',
          color: '#00ff88', textAlign: 'center', fontWeight: 'bold',
          textShadow: '0 0 15px rgba(0,255,136,0.5)',
        }}>
          SUBMITTED ✓
        </div>
      </Html>

      {/* Right: the realization */}
      <Confetti count={20} side="right" />
      <Scoreboard position={[3, 1, 0]} />

      {/* PPT missing */}
      <Float speed={2} rotationIntensity={0.5}>
        <group position={[3, -0.5, 1]}>
          <mesh>
            <boxGeometry args={[0.8, 1, 0.02]} />
            <meshStandardMaterial color="#ff9944" />
          </mesh>
          <Html center transform position={[0, 0, 0.02]} style={{ width: '80px' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
              textAlign: 'center', color: '#333',
            }}>
              .pptx
              <div style={{
                color: '#ff4757', fontWeight: 'bold', border: '2px solid #ff4757',
                padding: '2px', marginTop: '4px', transform: 'rotate(-8deg)',
              }}>
                MISSING
              </div>
            </div>
          </Html>
        </group>
      </Float>

      {/* Avatar celebrating then freezing */}
      <group position={[-2, -0.5, 2]} scale={0.6}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="celebrating" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.5} />
      </EffectComposer>
    </>
  );
}

export default function Chapter10({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch10-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-10">
      <div className="chapter-bg-number left">10</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 6], fov: 50 }}>
          <SubmissionScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch10-anim chapter-tag">Chapter 10</div>
          <h2 className="ch10-anim chapter-title">Submitted! ...No PPT</h2>
          <p className="ch10-anim chapter-description">
            The code works! The project is submitted! The celebration lasts exactly
            4.7 seconds — until the judges ask for your presentation.
            You look at your teammate. Your teammate looks at the floor.
          </p>
          <div className="ch10-anim" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginTop: '1.5rem',
            display: 'flex', gap: '12px', flexWrap: 'wrap',
          }}>
            <span style={{ color: '#00ff88' }}>Technical: 9/10</span>
            <span style={{ color: '#555' }}>|</span>
            <span style={{ color: '#ff4757' }}>PPT: N/A</span>
            <span style={{ color: '#555' }}>|</span>
            <span style={{ color: '#ff4757', animation: 'pulse 1s infinite' }}>Result: ❌</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
