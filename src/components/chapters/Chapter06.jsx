import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function ArrayVisualization({ position }) {
  const values = [42, 17, 85, 3, 69];
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.4}>
      <group ref={groupRef} position={position}>
        {values.map((val, i) => (
          <group key={i} position={[(i - 2) * 0.7, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial
                color="#00ff88"
                transparent
                opacity={0.15}
                emissive="#00ff88"
                emissiveIntensity={0.2}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[0.56, 0.56, 0.56]} />
              <meshStandardMaterial color="#00ff88" wireframe transparent opacity={0.4} />
            </mesh>
            <Html center transform position={[0, 0, 0.3]} style={{ width: '40px' }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                color: '#00ff88', textAlign: 'center', fontWeight: 'bold',
              }}>
                {val}
              </div>
            </Html>
            <Html center transform position={[0, -0.45, 0.3]} style={{ width: '30px' }}>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '8px',
                color: '#555', textAlign: 'center',
              }}>
                [{i}]
              </div>
            </Html>
          </group>
        ))}
      </group>
    </Float>
  );
}

function Checklist({ position }) {
  const items = ['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming', 'Sorting'];
  return (
    <Html center transform position={position} style={{ width: '200px' }}>
      <div style={{
        background: 'rgba(13, 17, 23, 0.9)', border: '1px solid #30363d',
        borderRadius: '8px', padding: '12px', fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px', color: '#e6edf3',
      }}>
        <div style={{ color: '#00ff88', marginBottom: '8px', fontWeight: 'bold' }}>📋 DSA ROADMAP</div>
        {items.map((item, i) => (
          <div key={i} style={{ marginBottom: '4px', color: i === 0 ? '#00ff88' : '#555' }}>
            {i === 0 ? '☑' : '☐'} {item}
          </div>
        ))}
      </div>
    </Html>
  );
}

function DSAScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ffffff" />
      <pointLight position={[3, 2, 2]} intensity={0.3} color="#00ff88" />

      <ArrayVisualization position={[0, 1, 0]} />
      <Checklist position={[3, 0, 0]} />

      <group position={[-2.5, -0.5, 1]} scale={0.7}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="energetic" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} intensity={0.4} />
      </EffectComposer>
    </>
  );
}

export default function Chapter06({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch06-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-06">
      <div className="chapter-bg-number left">06</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 6], fov: 45 }}>
          <DSAScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch06-anim chapter-tag">Chapter 06</div>
          <h2 className="ch06-anim chapter-title">DSA Arc Initialized</h2>
          <p className="ch06-anim chapter-description">
            New arc. New me. The desk is clean, the mind is fresh, and the LeetCode tab is
            open. Today you will learn Data Structures. Today everything changes.
            <br /><br />
            <em style={{ color: '#555' }}>Narrator: It did not change.</em>
          </p>
          <div className="ch06-anim speech-bubble">"New arc. New me. Let's gooo. 🚀"</div>
        </motion.div>
      </div>
    </section>
  );
}
