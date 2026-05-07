import React from 'react';
import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const AmbientAurora = () => {
  const isMobile = useMobile(1024);
  return (
    <div className="ambient-container" style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      overflow: 'hidden',
      background: '#000',
      pointerEvents: 'none'
    }}>
      {/* Dynamic Mesh Blobs */}
      <motion.div
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: isMobile ? '300px' : '600px',
          height: isMobile ? '300px' : '600px',
          background: 'radial-gradient(circle, rgba(157, 92, 255, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
          borderRadius: '50%'
        }}
      />

      <motion.div
        animate={{
          x: [0, -150, 150, 0],
          y: [0, 100, -100, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: isMobile ? '250px' : '500px',
          height: isMobile ? '250px' : '500px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
          filter: 'blur(100px)',
          borderRadius: '50%'
        }}
      />

      {/* Grid Pattern Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)`,
        backgroundSize: '40px 40px',
        opacity: 0.5
      }} />

      {/* Cinematic Grain Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'url("https://grainy-gradients.vercel.app/noise.svg")',
        opacity: 0.1,
        mixBlendMode: 'overlay'
      }} />
    </div>
  );
};

export default AmbientAurora;
