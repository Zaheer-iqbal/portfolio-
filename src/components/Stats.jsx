import React from 'react';
import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const Stats = () => {
  const isMobile = useMobile(768);

  const stats = [
    { label: "Active cases", value: "1.8M+" },
    { label: "Trusted Partners", value: "500+" },
    { label: "Years of Practice", value: "12+" },
    { label: "Projects Crafted", value: "1.2K+" }
  ];

  return (
    <section style={{ 
      padding: isMobile ? '6rem 1.5rem' : '10rem 10%', 
      backgroundColor: '#000',
    }}>
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr 1fr' : '1fr 1fr 1fr 1fr',
        gap: isMobile ? '4rem 2rem' : '4rem',
        textAlign: 'center'
      }}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          >
            <h3 style={{ 
              fontSize: isMobile ? '3rem' : '5.5rem', 
              fontWeight: 900, 
              marginBottom: '1rem', 
              color: '#9D5CFF', // The specific vibrant purple from the image
              lineHeight: 1,
              letterSpacing: '-2px'
            }}>
              {stat.value}
            </h3>
            <p style={{ 
              color: 'rgba(255,255,255,0.4)', 
              fontSize: '0.85rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em', 
              fontWeight: 700,
              margin: 0
            }}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
