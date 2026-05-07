import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float, PerspectiveCamera, Environment, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleRing = ({ count = 120, radius = 2.5, speed = 1, color = "#9D5CFF" }) => {
  const group = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x = Math.cos(angle) * (radius + (Math.random() - 0.5) * 0.5);
      const z = Math.sin(angle) * (radius + (Math.random() - 0.5) * 0.5);
      const y = (Math.random() - 0.5) * 1.5;
      temp.push({ position: [x, y, z], scale: Math.random() * 0.03 + 0.01 });
    }
    return temp;
  }, [count, radius]);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * speed * 0.15;
      group.current.rotation.z += delta * speed * 0.05;
    }
  });

  return (
    <group ref={group}>
      {particles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshBasicMaterial color={color} transparent opacity={0.4 + Math.random() * 0.6} />
        </mesh>
      ))}
    </group>
  );
};

const AnimatedCore = () => {
  const coreRef = useRef();
  const outerCoreRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  const { mouse, viewport } = useThree();

  useFrame((state, delta) => {
    // Mouse Interaction
    const targetX = (mouse.x * viewport.width) / 2;
    const targetY = (mouse.y * viewport.height) / 2;

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2;
      coreRef.current.rotation.y += delta * 0.3;

      // Smoothly follow mouse
      coreRef.current.position.x = THREE.MathUtils.lerp(coreRef.current.position.x, targetX * 0.1, 0.1);
      coreRef.current.position.y = THREE.MathUtils.lerp(coreRef.current.position.y, targetY * 0.1, 0.1);
    }

    if (outerCoreRef.current) {
      outerCoreRef.current.rotation.y -= delta * 0.1;
      outerCoreRef.current.rotation.z += delta * 0.05;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.z -= delta * 0.2;
      ringRef1.current.rotation.x = THREE.MathUtils.lerp(ringRef1.current.rotation.x, targetY * 0.2, 0.05);
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.y += delta * 0.25;
      ringRef2.current.rotation.z = THREE.MathUtils.lerp(ringRef2.current.rotation.z, targetX * 0.2, 0.05);
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Main Central Core */}
        <Sphere ref={coreRef} args={[1, 64, 64]} scale={0.85}>
          <MeshDistortMaterial
            color="#1a1a2e"
            distort={0.4}
            speed={3}
            roughness={0}
            metalness={1}
            emissive="#9D5CFF"
            emissiveIntensity={0.6}
            clearcoat={1}
          />
        </Sphere>

        {/* Wireframe Aura */}
        <Sphere ref={outerCoreRef} args={[1.2, 32, 32]} scale={1}>
          <meshStandardMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.15}
            emissive="#38BDF8"
            emissiveIntensity={0.2}
          />
        </Sphere>

        {/* Orbiting Glass Rings */}
        <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.8, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#9D5CFF"
            emissive="#9D5CFF"
            emissiveIntensity={3}
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh ref={ringRef2} rotation={[Math.PI / 2, Math.PI / 6, 0]}>
          <torusGeometry args={[2.2, 0.01, 16, 100]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={2}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Ambient Particles */}
        <ParticleRing count={100} radius={3} speed={1.2} color="#9D5CFF" />
        <ParticleRing count={80} radius={4} speed={-0.8} color="#38BDF8" />
      </Float>

      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1.5} />
    </group>
  );
};

const CyberCore3D = () => {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      opacity: 0.8
    }}>
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={40} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#9D5CFF" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#38BDF8" />
        <Environment preset="city" />
        <AnimatedCore />
      </Canvas>
    </div>
  );
};

export default CyberCore3D;
