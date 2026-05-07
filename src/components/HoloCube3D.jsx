import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, Float, Edges, Stars, MeshTransmissionMaterial } from '@react-three/drei';

const AnimatedShape = () => {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.15;
      outerRef.current.rotation.y += delta * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.3;
      innerRef.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1}>
        {/* Outer Glassy Shell */}
        <Icosahedron ref={outerRef} args={[1.6, 0]} scale={1.2}>
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={1}
            roughness={0}
            transmission={1}
            ior={1.2}
            chromaticAberration={0.02}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.1}
            temporalDistortion={0.1}
            color="#38BDF8"
          />
          <Edges scale={1} threshold={15} color="#38BDF8" />
        </Icosahedron>

        {/* Inner Glowing Core */}
        <Icosahedron ref={innerRef} args={[0.7, 0]}>
          <MeshDistortMaterial
            color="#9D5CFF"
            distort={0.5}
            speed={4}
            roughness={0}
            metalness={1}
            emissive="#9D5CFF"
            emissiveIntensity={2}
          />
        </Icosahedron>
      </Float>
    </group>
  );
};

const HoloCube3D = () => {
  return (
    <div style={{ width: '100%', height: '400px', position: 'relative' }}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#38BDF8" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#9D5CFF" />
        <AnimatedShape />
      </Canvas>
    </div>
  );
};

export default HoloCube3D;
