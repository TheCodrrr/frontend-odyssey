import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function CoffeeCup({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <cylinderGeometry args={[0.12, 0.1, 0.25, 12]} />
        <meshStandardMaterial color="#fefefe" roughness={0.4} />
      </mesh>
      {/* Coffee inside */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.05, 12]} />
        <meshStandardMaterial color="#3c1a00" />
      </mesh>
      {/* Handle */}
      <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.07, 0.02, 8, 12, Math.PI]} />
        <meshStandardMaterial color="#fefefe" />
      </mesh>
    </group>
  );
}

function Moon({ position }) {
  const moonRef = useRef();
  useFrame((state) => {
    if (moonRef.current) {
      moonRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.1) * 0.3;
    }
  });
  return (
    <mesh ref={moonRef} position={position}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#fffde7" emissive="#fffde7" emissiveIntensity={0.4} />
    </mesh>
  );
}

function NightScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.05} />
      <pointLight position={[0, 1, 2]} intensity={0.4} color="#4488ff" /> {/* Monitor glow */}
      <pointLight position={[-1.5, 1, 1]} intensity={0.3} color="#ffb347" /> {/* Desk lamp */}

      <Stars radius={50} depth={30} count={800} factor={2} saturation={0} fade speed={0.3} />
      <Moon position={[3, 2.5, -5]} />

      {/* Window frame */}
      <group position={[0, 1, -3]}>
        <mesh>
          <boxGeometry args={[3, 2, 0.05]} />
          <meshStandardMaterial color="#0a0a20" transparent opacity={0.8} />
        </mesh>
        {/* Window frame border */}
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[3.1, 2.1, 0.02]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      </group>

      {/* Desk */}
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[3.5, 0.08, 1.5]} />
        <meshStandardMaterial color="#2d1f14" roughness={0.8} />
      </mesh>

      {/* Monitor */}
      <group position={[0, 0, -0.5]}>
        <mesh>
          <boxGeometry args={[1.8, 1.1, 0.05]} />
          <meshStandardMaterial color="#111" emissive="#112244" emissiveIntensity={0.3} />
        </mesh>
        <Html center transform position={[0, 0, 0.04]} style={{ width: '250px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
            color: '#4488ff', lineHeight: 1.6, padding: '10px',
          }}>
            <div style={{ color: '#555' }}>// 11:59 PM</div>
            <div style={{ color: '#00ff88' }}>progress = <span style={{ color: '#ffb347' }}>99</span>%</div>
            <div style={{ color: '#ff4757', animation: 'pulse 1s infinite' }}>
              ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░ 99%
            </div>
            <div style={{ color: '#555', marginTop: '4px' }}>// so close...</div>
          </div>
        </Html>
      </group>

      {/* Lamp */}
      <group position={[-1.5, 0, 0.3]}>
        <mesh position={[0, 0.5, 0]} rotation={[0, 0, 0.3]}>
          <coneGeometry args={[0.2, 0.3, 8]} />
          <meshStandardMaterial color="#ffb347" emissive="#ffb347" emissiveIntensity={0.3} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
          <meshStandardMaterial color="#666" />
        </mesh>
      </group>

      {/* Coffee cups scattered */}
      <CoffeeCup position={[0.8, -0.7, 0.3]} />
      <CoffeeCup position={[-0.5, -0.7, 0.5]} rotation={[0, 0.5, 0]} />
      <CoffeeCup position={[1.2, -0.7, 0.6]} rotation={[0, -0.3, 0.1]} />
      <CoffeeCup position={[-1, -0.7, 0.2]} rotation={[0.1, 0, 0]} />

      {/* Avatar exhausted */}
      <group position={[0.5, -0.2, 1]} scale={0.6}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="exhausted" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} intensity={0.5} />
      </EffectComposer>
    </>
  );
}

export default function Chapter04({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch04-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-04" style={{ background: 'linear-gradient(180deg, #0d1117 0%, #1a1000 100%)' }}>
      <div className="chapter-bg-number left">04</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 0.5, 4], fov: 50 }}>
          <NightScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch04-anim chapter-tag" style={{ borderColor: '#ffb347', color: '#ffb347', background: 'rgba(255,179,71,0.1)' }}>Chapter 04</div>
          <h2 className="ch04-anim chapter-title" style={{ background: 'linear-gradient(135deg, #ffb347, #ff6b35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            The All-Nighter
          </h2>
          <p className="ch04-anim chapter-description">
            The sun went down. Then came back up. You didn't notice either event.
            The coffee cups have formed a support group. The progress bar has been
            stuck at 99% for three hours.
          </p>
          <div className="ch04-anim" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#ffb347',
            marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center',
          }}>
            <span>☕ × 7</span>
            <span style={{ color: '#555' }}>|</span>
            <span>🕐 11:59 PM</span>
            <span style={{ color: '#555' }}>|</span>
            <span style={{ color: '#ff4757' }}>99%...</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
