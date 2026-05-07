import React from 'react';
import { motion } from 'framer-motion';

const CyberRiver = () => {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1,
      overflow: 'hidden'
    }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        style={{ opacity: 0.6 }}
      >
        <defs>
          <linearGradient id="riverGradient" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(168, 85, 247, 0)" />
            <stop offset="30%" stopColor="rgba(168, 85, 247, 0.4)" />
            <stop offset="50%" stopColor="rgba(56, 189, 248, 0.6)" />
            <stop offset="70%" stopColor="rgba(168, 85, 247, 0.4)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </linearGradient>
          
          <filter id="riverGlow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Deep Flow 1 */}
        <motion.path
          d="M 1700 300 C 1400 100, 1000 600, 600 300 S 200 800, -100 500"
          fill="none"
          stroke="url(#riverGradient)"
          strokeWidth="3"
          animate={{ 
            strokeDashoffset: [0, -2000]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ 
            filter: 'url(#riverGlow)',
            strokeDasharray: '600 1200'
          }}
        />

        {/* Secondary Surface Flow */}
        <motion.path
          d="M 1700 350 C 1300 150, 900 650, 500 350 S 100 850, -100 550"
          fill="none"
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="1.5"
          animate={{ 
            strokeDashoffset: [0, -2500]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ 
            strokeDasharray: '300 900',
            filter: 'blur(1px)'
          }}
        />

        {/* Bottom Current */}
        <motion.path
          d="M 1700 700 C 1200 850, 800 400, 400 700 S 0 950, -100 600"
          fill="none"
          stroke="rgba(168, 85, 247, 0.15)"
          strokeWidth="4"
          animate={{ 
            strokeDashoffset: [0, -1500]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ 
            strokeDasharray: '800 1600',
            filter: 'blur(10px)'
          }}
        />

        {/* Sparkling Digital Debris */}
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={`sparkle-${i}`}
            r={1.5 + Math.random() * 2}
            fill="#fff"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%", opacity: [0, 1, 0] }}
            transition={{ 
              duration: 8 + Math.random() * 5, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 2
            }}
            style={{
              offsetPath: `path('M 1700 ${300 + i * 50} C 1400 ${100 + i * 20}, 1000 ${600 - i * 20}, 600 ${300 + i * 10} S 200 ${800 + i * 10}, -100 ${500 + i * 10}')`,
              boxShadow: '0 0 10px #fff'
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default CyberRiver;
