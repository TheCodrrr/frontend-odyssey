import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom, Glitch } from '@react-three/postprocessing';
import { GlitchMode } from 'postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function StickyNote({ position, rotation, text, color = '#ffeb3b' }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.02]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <Html center transform position={[0, 0, 0.02]} style={{ width: '80px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '8px', color: '#333',
            textAlign: 'center',
            lineHeight: 1.4,
          }}>
            {text}
          </div>
        </Html>
      </group>
    </Float>
  );
}

function MagnifyingGlass({ position }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3}>
      <group position={position}>
        <mesh>
          <torusGeometry args={[0.3, 0.04, 8, 24]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.8} />
        </mesh>
        <mesh position={[0, -0.4, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
        <mesh>
          <circleGeometry args={[0.28, 24]} />
          <meshStandardMaterial color="#88ccff" transparent opacity={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

function ErrorScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 2, 3]} intensity={0.5} color="#ff4757" />
      <pointLight position={[-3, 2, 2]} intensity={0.3} color="#ff6b6b" />

      {/* Monitor with error */}
      <group position={[0, 0.3, -1]}>
        <mesh>
          <boxGeometry args={[2.5, 1.5, 0.08]} />
          <meshStandardMaterial color="#111" emissive="#330000" emissiveIntensity={0.2} />
        </mesh>
        <Html center transform position={[0, 0, 0.05]} style={{ width: '350px' }}>
          <div style={{
            background: '#1a0000', padding: '16px', fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px', color: '#ff4757', border: '1px solid #ff4757', borderRadius: '6px',
            lineHeight: 1.7,
          }}>
            <div style={{ color: '#ff6b6b', marginBottom: '8px' }}>⚠ ERROR</div>
            <div>Traceback (most recent call last):</div>
            <div>&nbsp;&nbsp;File "main.py", line 47</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;result = data[index]</div>
            <div style={{ color: '#ff4757', fontWeight: 'bold' }}>
              IndexError: list index out of range
            </div>
            <div style={{ color: '#666', marginTop: '8px' }}>
              {'>'} Have you tried turning it off and on again?
            </div>
          </div>
        </Html>
      </group>

      <StickyNote position={[-2, 1, 0]} rotation={[0, 0.3, 0.1]} text="WHY?? Check index bounds" />
      <StickyNote position={[2.2, 0.5, 0.5]} rotation={[0, -0.2, -0.1]} text="TODO: fix this before demo" color="#ff9999" />
      <MagnifyingGlass position={[1.8, 1.5, 0]} />

      <group position={[-2, -0.5, 1]} scale={0.7}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="confused" scrollVelocity={scrollVelocity} />
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} intensity={0.4} />
        <Glitch delay={[3, 6]} duration={[0.1, 0.3]} strength={[0.05, 0.1]} mode={GlitchMode.SPORADIC} />
      </EffectComposer>
    </>
  );
}

export default function Chapter02({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.ch02-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-02">
      <div className="chapter-bg-number left">02</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 1, 5], fov: 45 }}>
          <ErrorScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content left" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch02-anim chapter-tag">Chapter 02</div>
          <h2 className="ch02-anim chapter-title">Error on Line 47</h2>
          <p className="ch02-anim chapter-description">
            The code compiled. Once. Then the errors arrived. An <code>IndexError</code> on
            line 47. The line you swore was perfect. The sticky notes begin their assault
            on the monitor's bezels.
          </p>
          <div className="ch02-anim terminal-box" style={{ marginTop: '1.5rem' }}>
            <div className="terminal-header">
              <span className="terminal-dot red" /><span className="terminal-dot yellow" /><span className="terminal-dot green" />
            </div>
            <div className="terminal-body">
              <div className="red">✗ IndexError: list index out of range</div>
              <div className="dim">  at main.py:47</div>
              <div className="amber" style={{ marginTop: '8px' }}>
                "It worked on my machine..." — Every developer ever
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
