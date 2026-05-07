import React from 'react';
import { motion } from 'framer-motion';

const SuccessStatusCard = () => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      style={{
        width: '280px',
        height: '360px',
        backgroundColor: '#050505',
        borderRadius: '40px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(147, 51, 234, 0.05)',
        cursor: 'default'
      }}
    >
      {/* Background Noise Texture */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.03,
        pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />

      {/* Animated Wave Path */}
      <svg 
        viewBox="0 0 280 360" 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          width: '100%', 
          height: '100%',
          pointerEvents: 'none'
        }}
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        <motion.path
          d="M -20 180 Q 70 190 140 170 T 300 130"
          fill="none"
          stroke="#9333ea"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          style={{
            filter: 'drop-shadow(0 0 12px rgba(147, 51, 234, 0.6))'
          }}
        />
        
        {/* Glowing Orb */}
        <motion.circle
          r="10"
          fill="#fff"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={{
            offsetPath: "path('M -20 180 Q 70 190 140 170 T 300 130')",
            filter: 'blur(0.5px)',
            boxShadow: '0 0 25px 8px rgba(255, 255, 255, 0.4)'
          }}
        />
        
        {/* Secondary Orb Trail */}
        <motion.circle
          r="6"
          fill="rgba(255, 255, 255, 0.5)"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 0.1
          }}
          style={{
            offsetPath: "path('M -20 180 Q 70 190 140 170 T 300 130')",
          }}
        />
      </svg>

      {/* Center Icon Container */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {/* External Glow */}
        <div style={{
          position: 'absolute',
          inset: '-20px',
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.2) 0%, transparent 70%)',
          filter: 'blur(10px)',
          pointerEvents: 'none'
        }} />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, stiffness: 100 }}
          style={{
            width: '72px',
            height: '72px',
            background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 15px 35px rgba(124, 58, 237, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.3)',
          }}
        >
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="white" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <motion.polyline 
              points="20 6 9 17 4 12"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Content Skeleton */}
      <div style={{
        marginTop: '50px',
        width: '100%',
        padding: '0 32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 10
      }}>
        <div style={{
          width: '100%',
          height: '10px',
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%)',
          borderRadius: '5px'
        }} />
        <div style={{
          width: '60%',
          height: '10px',
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
          borderRadius: '5px'
        }} />
      </div>

      {/* Reflection / Shine Effect */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '50%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.02), transparent)',
        transform: 'skewX(-25deg)',
        pointerEvents: 'none'
      }} />
    </motion.div>
  );
};

export default SuccessStatusCard;
