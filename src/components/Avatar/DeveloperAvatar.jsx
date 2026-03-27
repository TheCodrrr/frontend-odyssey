import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/* Low-poly developer avatar built entirely from Three.js primitives */
export default function DeveloperAvatar({ mouseX = 0, mouseY = 0, emotion = 'confident', scrollVelocity = 0 }) {
  const groupRef = useRef();
  const headRef = useRef();
  const bodyRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();

  const skinColor = useMemo(() => new THREE.Color('#ffcc99'), []);
  const hoodieColor = useMemo(() => new THREE.Color('#2d3748'), []);
  const pantsColor = useMemo(() => new THREE.Color('#1a202c'), []);
  const glassesColor = useMemo(() => new THREE.Color('#63b3ed'), []);
  const hairColor = useMemo(() => new THREE.Color('#4a2c0a'), []);
  const shoeColor = useMemo(() => new THREE.Color('#222'));
  const headphoneColor = useMemo(() => new THREE.Color('#555'), []);

  // Emotion-based tilt / offsets
  const emotionConfig = useMemo(() => {
    const configs = {
      confident: { bodyTilt: 0, headTilt: 0.05, armAngle: 0.3 },
      smug: { bodyTilt: -0.1, headTilt: 0.1, armAngle: -0.2 },
      confused: { bodyTilt: 0, headTilt: 0.3, armAngle: 0.5 },
      horrified: { bodyTilt: 0, headTilt: -0.1, armAngle: 1.2 },
      exhausted: { bodyTilt: 0.15, headTilt: 0.2, armAngle: 0 },
      shocked: { bodyTilt: 0, headTilt: -0.1, armAngle: 0.8 },
      energetic: { bodyTilt: -0.05, headTilt: -0.05, armAngle: -0.5 },
      sneaky: { bodyTilt: 0.05, headTilt: 0.15, armAngle: 0.1 },
      focused: { bodyTilt: 0.05, headTilt: 0.1, armAngle: 0 },
      panic: { bodyTilt: 0, headTilt: -0.2, armAngle: 1.5 },
      celebrating: { bodyTilt: -0.1, headTilt: -0.15, armAngle: -1.2 },
      writing: { bodyTilt: 0.2, headTilt: 0.25, armAngle: 0.3 },
      blank: { bodyTilt: 0, headTilt: 0, armAngle: 0 },
    };
    return configs[emotion] || configs.confident;
  }, [emotion]);

  useFrame((state, delta) => {
    if (!groupRef.current || !headRef.current) return;

    // Head follows mouse with lerp
    const targetRotX = mouseY * 0.3;
    const targetRotY = mouseX * 0.4;
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetRotX + emotionConfig.headTilt, 0.05);
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetRotY, 0.05);

    // Body slight tilt toward mouse
    if (bodyRef.current) {
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, mouseX * 0.1, 0.03);
      bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, emotionConfig.bodyTilt, 0.03);
    }

    // Eyes follow cursor
    const eyeOffsetX = mouseX * 0.03;
    const eyeOffsetY = mouseY * 0.02;
    if (leftEyeRef.current) {
      leftEyeRef.current.position.x = -0.15 + eyeOffsetX;
      leftEyeRef.current.position.y = 0.08 + eyeOffsetY;
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.position.x = 0.15 + eyeOffsetX;
      rightEyeRef.current.position.y = 0.08 + eyeOffsetY;
    }

    // Scroll velocity → sway
    const sway = Math.sin(state.clock.elapsedTime * 2) * Math.min(scrollVelocity * 0.5, 0.15);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, sway, 0.05);

    // Idle bob
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef} scale={0.8}>
        <group ref={bodyRef}>
          {/* === BODY (Hoodie) === */}
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.7, 0.9, 0.45]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.8} />
          </mesh>

          {/* Hoodie hood */}
          <mesh position={[0, 0.4, -0.1]}>
            <boxGeometry args={[0.55, 0.25, 0.35]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.8} />
          </mesh>

          {/* === HEAD === */}
          <group ref={headRef} position={[0, 0.75, 0]}>
            {/* Head */}
            <mesh>
              <boxGeometry args={[0.5, 0.5, 0.45]} />
              <meshStandardMaterial color={skinColor} roughness={0.6} />
            </mesh>

            {/* Messy hair */}
            <mesh position={[0, 0.28, 0]}>
              <boxGeometry args={[0.55, 0.15, 0.5]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
            <mesh position={[0.15, 0.32, 0.05]}>
              <boxGeometry args={[0.15, 0.1, 0.12]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
            <mesh position={[-0.2, 0.33, -0.05]}>
              <boxGeometry args={[0.12, 0.12, 0.1]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>

            {/* Eyes */}
            <mesh ref={leftEyeRef} position={[-0.15, 0.08, 0.23]}>
              <boxGeometry args={[0.08, 0.08, 0.02]} />
              <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
            </mesh>
            <mesh ref={rightEyeRef} position={[0.15, 0.08, 0.23]}>
              <boxGeometry args={[0.08, 0.08, 0.02]} />
              <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.3} />
            </mesh>
            {/* Pupils */}
            <mesh position={[-0.15, 0.08, 0.245]}>
              <boxGeometry args={[0.04, 0.04, 0.01]} />
              <meshStandardMaterial color="#111" />
            </mesh>
            <mesh position={[0.15, 0.08, 0.245]}>
              <boxGeometry args={[0.04, 0.04, 0.01]} />
              <meshStandardMaterial color="#111" />
            </mesh>

            {/* Glasses frame */}
            <mesh position={[0, 0.08, 0.24]}>
              <boxGeometry args={[0.5, 0.14, 0.02]} />
              <meshStandardMaterial color={glassesColor} transparent opacity={0.4} metalness={0.8} />
            </mesh>

            {/* Mouth - changes with emotion */}
            <mesh position={[0, -0.1, 0.23]}>
              <boxGeometry args={[emotion === 'panic' || emotion === 'shocked' ? 0.15 : 0.1, emotion === 'panic' || emotion === 'shocked' ? 0.1 : 0.03, 0.02]} />
              <meshStandardMaterial color="#cc8866" />
            </mesh>
          </group>

          {/* === HEADPHONES around neck === */}
          <mesh position={[0, 0.35, 0]} rotation={[0.3, 0, 0]}>
            <torusGeometry args={[0.3, 0.03, 8, 16, Math.PI]} />
            <meshStandardMaterial color={headphoneColor} metalness={0.6} />
          </mesh>

          {/* === ARMS === */}
          {/* Left arm */}
          <mesh position={[-0.5, -0.1, 0]} rotation={[0, 0, emotionConfig.armAngle]}>
            <boxGeometry args={[0.18, 0.7, 0.2]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.8} />
          </mesh>
          {/* Left hand */}
          <mesh position={[-0.55, -0.45 + Math.sin(emotionConfig.armAngle) * 0.3, 0.05]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>

          {/* Right arm */}
          <mesh position={[0.5, -0.1, 0]} rotation={[0, 0, -emotionConfig.armAngle]}>
            <boxGeometry args={[0.18, 0.7, 0.2]} />
            <meshStandardMaterial color={hoodieColor} roughness={0.8} />
          </mesh>
          {/* Right hand */}
          <mesh position={[0.55, -0.45 + Math.sin(emotionConfig.armAngle) * 0.3, 0.05]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>

          {/* === LEGS === */}
          <mesh position={[-0.15, -0.75, 0]}>
            <boxGeometry args={[0.25, 0.55, 0.3]} />
            <meshStandardMaterial color={pantsColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.15, -0.75, 0]}>
            <boxGeometry args={[0.25, 0.55, 0.3]} />
            <meshStandardMaterial color={pantsColor} roughness={0.9} />
          </mesh>

          {/* === SHOES === */}
          <mesh position={[-0.15, -1.08, 0.05]}>
            <boxGeometry args={[0.25, 0.12, 0.35]} />
            <meshStandardMaterial color={shoeColor} roughness={0.7} />
          </mesh>
          <mesh position={[0.15, -1.08, 0.05]}>
            <boxGeometry args={[0.25, 0.12, 0.35]} />
            <meshStandardMaterial color={shoeColor} roughness={0.7} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}
