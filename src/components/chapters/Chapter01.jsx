import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

/* RGB PC Tower */
function PCTower({ position }) {
  const lightRef = useRef();
  useFrame((state) => {
    if (lightRef.current) {
      const hue = (state.clock.elapsedTime * 0.3) % 1;
      lightRef.current.color.setHSL(hue, 1, 0.5);
    }
  });
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.6, 1.2, 0.5]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Side panel glass */}
      <mesh position={[0.31, 0, 0]}>
        <boxGeometry args={[0.02, 1, 0.4]} />
        <meshStandardMaterial color="#333" transparent opacity={0.4} />
      </mesh>
      <pointLight ref={lightRef} position={[0.3, 0, 0]} intensity={2} distance={3} />
      {/* Fan grills */}
      {[0.3, 0, -0.3].map((y, i) => (
        <mesh key={i} position={[0, y, 0.26]}>
          <circleGeometry args={[0.12, 8]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      ))}
    </group>
  );
}

/* Monitor */
function Monitor({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Screen */}
      <mesh>
        <boxGeometry args={[1.4, 0.9, 0.05]} />
        <meshStandardMaterial color="#111" emissive="#112233" emissiveIntensity={0.3} />
      </mesh>
      {/* Bezel */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[1.5, 1, 0.02]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      {/* Stand */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[0.1, 0.3, 0.1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0, -0.75, 0]}>
        <boxGeometry args={[0.5, 0.04, 0.3]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      {/* Code on screen */}
      <Html center transform position={[0, 0, 0.04]} style={{ width: '200px' }}>
        <div
          style={{
            background: '#0d1117',
            padding: '12px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: '#00ff88',
            borderRadius: '4px',
            lineHeight: 1.6,
          }}
        >
          <span style={{ color: '#ff79c6' }}>print</span>
          <span style={{ color: '#f8f8f2' }}>(</span>
          <span style={{ color: '#f1fa8c' }}>"Hello World"</span>
          <span style={{ color: '#f8f8f2' }}>)</span>
        </div>
      </Html>
    </group>
  );
}

/* Keyboard */
function Keyboard({ position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[1.2, 0.06, 0.4]} />
      <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
    </mesh>
  );
}

/* Desk Scene */
function DeskScene({ mouseX, mouseY, scrollVelocity }) {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseX * 0.15,
        0.03
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ffffff" />

      <group ref={groupRef} position={[0, -0.5, 0]} rotation={[0.3, -0.2, 0]}>
        {/* Desk surface */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[4, 0.1, 1.8]} />
          <meshStandardMaterial color="#3d2b1f" roughness={0.7} />
        </mesh>
        {/* Desk legs */}
        {[
          [-1.8, -1.1, -0.7],
          [1.8, -1.1, -0.7],
          [-1.8, -1.1, 0.7],
          [1.8, -1.1, 0.7],
        ].map((pos, i) => (
          <mesh key={i} position={pos}>
            <boxGeometry args={[0.08, 1.5, 0.08]} />
            <meshStandardMaterial color="#2a1f14" />
          </mesh>
        ))}

        {/* Triple monitors */}
        <Monitor position={[-1.5, 0.5, -0.3]} rotation={[0, 0.3, 0]} />
        <Monitor position={[0, 0.6, -0.4]} />
        <Monitor position={[1.5, 0.5, -0.3]} rotation={[0, -0.3, 0]} />

        {/* PC Tower */}
        <PCTower position={[2.5, 0.3, 0]} />

        {/* Keyboard & Mouse */}
        <Keyboard position={[0, -0.2, 0.4]} />
        <mesh position={[0.8, -0.22, 0.5]}>
          <boxGeometry args={[0.15, 0.05, 0.25]} />
          <meshStandardMaterial color="#333" />
        </mesh>

        {/* Chair */}
        <mesh position={[0, -0.5, 1.2]}>
          <boxGeometry args={[0.8, 0.08, 0.6]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <mesh position={[0, 0.1, 1.5]}>
          <boxGeometry args={[0.7, 1, 0.08]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        {/* Avatar sitting */}
        <group position={[0, 0.5, 1]} scale={0.6}>
          <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="smug" scrollVelocity={scrollVelocity} />
        </group>
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.4} intensity={0.3} />
      </EffectComposer>
    </>
  );
}

export default function Chapter01({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.ch01-anim'), {
        y: 80,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-01">
      <div className="chapter-bg-number right">01</div>

      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
          <DeskScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>

      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="ch01-anim chapter-tag">Chapter 01</div>
          <h2 className="ch01-anim chapter-title">The Ultimate Setup</h2>
          <p className="ch01-anim chapter-description">
            Triple monitor fortress assembled. RGB at maximum. The chair is ergonomic,
            the keyboard is mechanical, and the mouse has more DPI than your GPA.
            <br /><br />
            All three screens display the same thing: <code>print("Hello World")</code>.
          </p>
          <div className="ch01-anim speech-bubble">"I am ready."</div>
        </motion.div>
      </div>
    </section>
  );
}
