import React from 'react';
import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const WhyHireMe = () => {
  const isMobile = useMobile(768);

  const values = [
    { title: "SPEED", desc: "60FPS Performance", icon: "⚡" },
    { title: "QUALITY", desc: "Clean Architecture", icon: "💎" },
    { title: "SCALABILITY", desc: "Future-Ready Code", icon: "🚀" }
  ];

  return (
    <section id="why-hire-me" style={{
      padding: isMobile ? '6rem 1.5rem' : '10rem 10%',
      backgroundColor: '#000',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Decorative Glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(157, 92, 255, 0.08) 0%, transparent 70%)', filter: 'blur(100px)', zIndex: 0 }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ color: 'var(--primary)', fontWeight: 800, letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.9rem' }}
        >
          Work with me
        </motion.span>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ 
            fontSize: isMobile ? '3rem' : '6rem', 
            fontWeight: 900, 
            color: '#fff', 
            margin: '1.5rem 0 3rem 0', 
            lineHeight: 1,
            letterSpacing: '-3px'
          }}
        >
          READY TO START <br/>
          <span style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.4)' }}>YOUR PROJECT?</span>
        </motion.h2>

        <div style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row', 
          justifyContent: 'center', 
          gap: isMobile ? '2rem' : '4rem',
          marginBottom: '5rem'
        }}>
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ flex: 1 }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{v.icon}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: '0 0 0.5rem 0' }}>{v.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', fontWeight: 600 }}>{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* THE MAIN ACTION BUTTON */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <a 
            href="#contact" 
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 0 60px rgba(157, 92, 255, 0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'linear-gradient(135deg, #9D5CFF, #6366f1)',
                color: '#fff',
                padding: '1.5rem 4rem',
                borderRadius: '100px',
                border: 'none',
                fontSize: '1.2rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
              }}
            >
              GET IN TOUCH
              <motion.span
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </motion.button>
          </a>
        </motion.div>

        <p style={{ color: 'rgba(255,255,255,0.3)', marginTop: '3rem', fontSize: '0.9rem' }}>
          Available for freelance and full-time opportunities.
        </p>

      </div>
    </section>
  );
};

export default WhyHireMe;
