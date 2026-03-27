import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import DeveloperAvatar from '../Avatar/DeveloperAvatar';
import * as THREE from 'three';

function ExamDesk({ position, delay = 0 }) {
  return (
    <group position={position}>
      {/* Desk */}
      <mesh>
        <boxGeometry args={[0.8, 0.04, 0.5]} />
        <meshStandardMaterial color="#b0956e" roughness={0.8} />
      </mesh>
      {/* Legs */}
      {[[-0.35, -0.35, -0.2], [0.35, -0.35, -0.2], [-0.35, -0.35, 0.2], [0.35, -0.35, 0.2]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.03, 0.65, 0.03]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
      ))}
      {/* Chair */}
      <mesh position={[0, -0.3, 0.45]}>
        <boxGeometry args={[0.4, 0.04, 0.35]} />
        <meshStandardMaterial color="#666" />
      </mesh>
    </group>
  );
}

function ThoughtBubble({ position, text }) {
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <Html center transform position={position} style={{ width: '100px' }}>
        <div style={{
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '12px', padding: '6px 10px', fontFamily: "'JetBrains Mono', monospace",
          fontSize: '7px', color: '#8b949e', textAlign: 'center',
          backdropFilter: 'blur(4px)',
        }}>
          {text}
        </div>
      </Html>
    </Float>
  );
}

function ExamScene({ mouseX, mouseY, scrollVelocity }) {
  return (
    <>
      <ambientLight intensity={0.2} color="#e0e0e0" />
      <pointLight position={[0, 4, 2]} intensity={0.5} color="#f0f0ff" />
      <pointLight position={[-3, 3, 1]} intensity={0.2} color="#ddd" />

      {/* Rows of desks */}
      {[0, 1, 2, 3].map((row) =>
        [-1.5, 0, 1.5].map((col, ci) => (
          <ExamDesk key={`${row}-${ci}`} position={[col, 0, -row * 1.5]} />
        ))
      )}

      {/* Thought bubbles */}
      <ThoughtBubble position={[-1, 2, 0]} text="O(n log n)..." />
      <ThoughtBubble position={[1.5, 2.5, -1]} text="Binary Tree?" />
      <ThoughtBubble position={[0, 3, -0.5]} text="HashMap..." />
      <ThoughtBubble position={[-2, 2.5, -1.5]} text="stack.pop()" />

      {/* Clock */}
      <group position={[3, 3, -4]}>
        <mesh>
          <circleGeometry args={[0.5, 24]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[0.48, 24]} />
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
      </group>

      {/* Avatar writing */}
      <group position={[0, 0.7, 0.2]} scale={0.5}>
        <DeveloperAvatar mouseX={mouseX} mouseY={mouseY} emotion="writing" scrollVelocity={scrollVelocity} />
      </group>

      {/* Books scattered */}
      {[[-0.5, 0.1, 0.3], [0.4, 0.08, 0.25], [-0.3, 0.06, 0.35]].map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, Math.random() * 0.5, 0]}>
          <boxGeometry args={[0.3 + i * 0.05, 0.04, 0.2]} />
          <meshStandardMaterial color={['#3d5a80', '#c1121f', '#2d6a4f'][i]} />
        </mesh>
      ))}

      <EffectComposer>
        <Bloom luminanceThreshold={0.5} intensity={0.2} />
      </EffectComposer>
    </>
  );
}

export default function Chapter11({ mouseX = 0, mouseY = 0, scrollVelocity = 0 }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('.ch11-anim'), {
        y: 60, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="chapter-section" id="chapter-11">
      <div className="chapter-bg-number right">11</div>
      <div className="chapter-3d">
        <Canvas camera={{ position: [0, 2, 4], fov: 50 }}>
          <ExamScene mouseX={mouseX} mouseY={mouseY} scrollVelocity={scrollVelocity} />
        </Canvas>
      </div>
      <div className="chapter-content right" style={{ zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
          <div className="ch11-anim chapter-tag">Chapter 11</div>
          <h2 className="ch11-anim chapter-title">Exam Season</h2>
          <p className="ch11-anim chapter-description">
            The exam hall stretches infinitely. Your mind overflows with fragments:
            <code>O(n log n)</code>, <code>HashMap</code>, <code>Binary Tree</code>.
            The pen is moving. Whether it's writing correct answers is another story.
          </p>
          <div className="ch11-anim" style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8b949e',
            marginTop: '1rem', lineHeight: 2,
          }}>
            💭 "Was it DFS or BFS?"<br />
            💭 "Definitely O(1)... right?"<br />
            💭 "Draw the tree. Wait—which tree?"
          </div>
        </motion.div>
      </div>
    </section>
  );
}
