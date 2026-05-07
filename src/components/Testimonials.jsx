import React from 'react';
import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const Testimonials = () => {
  const isMobile = useMobile(1024);


  const stories = [
    {
      quote: "Strategic, creative, and incredibly detail-oriented. They delivered a brand experience that exceeded our expectations.",
      author: "Amelia Wright",
      role: "Head of Marketing",
      company: "Vogue Tech"
    },
    {
      quote: "The collaboration was seamless. Their UX decisions significantly improved our user retention and product engagement.",
      author: "Lucas Moreno",
      role: "Product Manager",
      company: "NexGen App"
    },
    {
      quote: "A rare combination of technical expertise and artistic vision. The final result felt premium and perfectly purposeful.",
      author: "Hannah Lee",
      role: "Creative Director",
      company: "Studio 88"
    },
    {
      quote: "Professionalism at its peak. The system they built for us is scalable, secure, and incredibly fast.",
      author: "David Chen",
      role: "CTO",
      company: "CloudScale"
    },
    {
      quote: "They turned our complex requirements into a simple, elegant software solution. Highly recommended for any MVP.",
      author: "Sarah J.",
      role: "Founder",
      company: "StartUp Hub"
    }
  ];

  // Double the stories for a seamless infinite loop
  const marqueeStories = [...stories, ...stories];

  return (
    <section id="testimonials" style={{
      padding: isMobile ? '4rem 0' : '6rem 0',
      backgroundColor: '#000',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 4rem' }}>
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '4rem' }}
        >
          <h2 style={{
            fontSize: isMobile ? '2.5rem' : '4rem',
            fontWeight: 900,
            color: '#fff',
            margin: 0,
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Client <span style={{ color: 'var(--primary)' }}>Stories</span>
          </h2>
          <div style={{ width: '60px', height: '3px', background: 'var(--primary)', marginTop: '0.8rem' }} />
        </motion.div>
      </div>

      {/* Auto-Scrolling Marquee Container */}
      <div style={{
        display: 'flex',
        width: 'max-content',
        position: 'relative'
      }}>
        <motion.div
          animate={{
            x: [0, -1500], // Adjust based on card width
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            display: 'flex',
            gap: '2rem',
            paddingLeft: '2rem'
          }}
        >
          {marqueeStories.map((story, index) => (
            <div
              key={index}
              style={{
                width: isMobile ? '300px' : '450px',
                padding: '3rem',
                borderRadius: '32px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexShrink: 0
              }}
            >
              <div style={{ marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <span key={i} style={{ color: '#fbbf24', fontSize: '0.8rem' }}>★</span>
                  ))}
                </div>
                <p style={{
                  fontSize: isMobile ? '1.05rem' : '1.15rem',
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 500,
                  margin: 0
                }}>
                  “{story.quote}”
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <div style={{
                  width: '45px', height: '45px',
                  background: 'linear-gradient(45deg, #8b5cf6, #ec4899)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', fontWeight: 900, color: '#fff'
                }}>
                  {story.author[0]}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', margin: 0 }}>{story.author}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', margin: '0.2rem 0 0 0', fontWeight: 600 }}>
                    {story.role} @ {story.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Blur Overlays for Smooth Fading */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, bottom: 0,
        width: '15%',
        background: 'linear-gradient(to right, #000, transparent)',
        pointerEvents: 'none',
        zIndex: 2
      }} />
      <div style={{
        position: 'absolute',
        top: 0, right: 0, bottom: 0,
        width: '15%',
        background: 'linear-gradient(to left, #000, transparent)',
        pointerEvents: 'none',
        zIndex: 2
      }} />
    </section>
  );
};

export default Testimonials;
