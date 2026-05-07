import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  const items = [
    "Web Development", "Motion Graphics", "Brand Strategy", "Product Design",
    "Web Development", "Motion Graphics", "Brand Strategy", "Product Design"
  ];

  return (
    <div style={{
      width: '100%',
      overflow: 'hidden',
      padding: '2rem 0',
      background: 'transparent',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      display: 'flex',
      whiteSpace: 'nowrap',
      position: 'relative'
    }}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
        style={{
          display: 'flex',
          gap: '4rem'
        }}
      >
        {items.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem'
          }}>
            <span style={{
              fontSize: '4rem',
              fontWeight: 800,
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255, 255, 255, 0.3)',
              textTransform: 'uppercase'
            }}>
              {item}
            </span>
            <span style={{
              fontSize: '2rem',
              color: 'var(--primary)'
            }}>
              *
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
