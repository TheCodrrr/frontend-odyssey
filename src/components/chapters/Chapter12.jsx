import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function DustyArray({ position }) {
  const values = ['??', '??', '??', '??', '??'];
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <Float speed={0.5} floatIntensity={0.1}>
      <group ref={groupRef} position={position}>
        {values.map((val, i) => (
          <group key={i} position={[(i - 2) * 0.7, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial color="#555" transparent opacity={0.1} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.56, 0.56, 0.56]} />
              <meshStandardMaterial color="#444" wireframe transparent opacity={0.2} />
            </mesh>
            <Html center transform position={[0, 0, 0.3]} style={{ width: '30px' }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                color: '#444', textAlign: 'center',
              }}>
                {val}
              </div>
            </Html>
          </group>
        ))}
        {/* Dust particles */}
        {Array.from({ length: 15 }, (_, i) => (
          <mesh key={`dust-${i}`} position={[(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 1, (Math.random() - 0.5) * 1]}>
            <sphereGeometry args={[0.02, 4, 4]} />
            <meshStandardMaterial color="#666" transparent opacity={0.3} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Tumbleweed({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5;
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.5 + position[0];
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <dodecahedronGeometry args={[0.15, 0]} />
      <meshStandardMaterial color="#8b7355" wireframe />
    </mesh>
  );
}

function ResetScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 2, 3]} intensity={0.3} color="#888" />

      {/* Dusty array from ch6 */}
      <DustyArray position={[0, 1.5, -1]} />

      {/* Tumbleweed */}
      <Tumbleweed position={[1, 0, 1]} />

      {/* Browser tab */}
      <Html center transform position={[0, 0.2, -0.5]} style={{ width: '300px' }}>
        <div style={{
          background: '#161b22', border: '1px solid #30363d', borderRadius: '8px',
          overflow: 'hidden',
        }}>
          <div style={{
            background: '#0d1117', padding: '6px 12px',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '9px',
            color: '#555', borderBottom: '1px solid #30363d',
          }}>
            📄 (1) Arrays & Strings — Day 1
          </div>
          <div style={{
            padding: '12px', fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px', color: '#444',
          }}>
            <div style={{ marginBottom: '6px', color: '#555' }}>📋 DSA PROGRESS</div>
            <div style={{ color: '#333' }}>
              DSA Progress [░░░░░░░░░░] <span style={{ color: '#ff4757' }}>RESET</span>
            </div>
            <div style={{ marginTop: '8px' }}>
              {['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming', 'Sorting'].map((item, i) => (
                <div key={i} style={{ color: '#333', marginBottom: '2px' }}>☐ {item}</div>
              ))}
            </div>
          </div>
        </div>
      </Html>

      {/* Calendar */}
      <Html center transform position={[3, 1.5, -2]} style={{ width: '100px' }}>
        <div style={{
          background: '#1c2333', border: '1px solid #30363d', borderRadius: '6px',
          padding: '8px', fontFamily: "'JetBrains Mono', monospace", fontSize: '8px',
          color: '#444',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '4px', color: '#555' }}>📅 2024</div>
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, i) => (
            <div key={i} style={{ textDecoration: 'line-through', color: '#333' }}>{m} ✗</div>
          ))}
        </div>
      </Html>

      {/* Avatar blank stare — intentionally doesn't track mouse */}
      <group position={[-2, -0.3, 1.5]} scale={0.65}>
        <DeveloperAvatar mouseX={0} mouseY={0} emotion="blank" scrollVelocity={0} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.5} intensity={0.15} />
      </EffectComposer>
    </>
  );
}

export default function Chapter12({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch12-anim'), {
        y: 40, opacity: 0, stagger: 0.15, duration: 1.2, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-12" style={{ filter: 'saturate(0.6)' }}>
      <div className="chapter-bg-number left">12</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
          <ResetScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1 }}>
          <div className="ch12-anim chapter-tag" style={{ borderColor: '#555', color: '#555', background: 'rgba(85,85,85,0.1)' }}>Chapter 12</div>
          <h2 className="ch12-anim chapter-title" style={{ background: 'linear-gradient(135deg, #666, #444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            DSA Memory: Not Found
          </h2>
          <p className="ch12-anim chapter-description" style={{ color: '#555' }}>
            You open the "Day 1 — Arrays" tab from six months ago. The progress bar?
            Reset. The checklist? Empty. The knowledge? <code>404 Not Found</code>.
            <br /><br />
            The arrays from Chapter 06 are dusty now. A tumbleweed rolls through
            your empty mind.
          </p>
          <div className="ch12-anim" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#444',
            marginTop: '1rem',
          }}>
            DSA Progress [░░░░░░░░░░] <span style={{ color: '#ff4757' }}>RESET</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
