import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import useMobile from '../hooks/useMobile';
import HireMeModal from './HireMeModal';

// 3D Tilt Component for Cards
const TiltCard = ({ children, style }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
};

const ContactSection = () => {
  const isMobile = useMobile(1024);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const floatingKeywords = [
    { text: "POS System", x: -40, y: -160, z: 20 },
    { text: "API", x: 140, y: -90, z: -20 },
    { text: "MVP Ready", x: 220, y: -10, z: 40 },
    { text: "CRM", x: 180, y: 100, z: -10 },
    { text: "ERP", x: 40, y: 180, z: 30 },
    { text: "Cloud", x: -80, y: 160, z: -30 },
    { text: "Inventory", x: -200, y: 100, z: 50 },
    { text: "UI / UX", x: -240, y: -40, z: -40 },
  ];

  return (
    <section id="contact" style={{
      padding: isMobile ? '6rem 1.5rem 4rem 1.5rem' : '8rem 8% 4rem 8%',
      backgroundColor: '#050505',
      minHeight: isMobile ? 'auto' : '100vh',
      height: 'auto',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      perspective: '1200px',
      scrollSnapAlign: 'start',
      scrollMarginTop: '100px',
      zIndex: 10
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'center' : 'flex-end',
          maxWidth: '1400px',
          width: '100%',
          margin: '0 auto 2.5rem auto',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          paddingBottom: '1.5rem',
          gap: isMobile ? '1.5rem' : '0'
        }}
      >
        <div style={{ textAlign: isMobile ? 'center' : 'left' }}>
          <h2 style={{
            fontSize: isMobile ? '2.2rem' : '3.5rem',
            fontWeight: 900,
            color: '#fff',
            margin: 0,
            lineHeight: 1.1,
            textTransform: 'uppercase',
            letterSpacing: '-1px'
          }}>
            Let’s <span style={{ color: 'var(--primary)' }}>Connect</span>
          </h2>
          <div style={{ width: '50px', height: '3px', background: 'var(--primary)', marginTop: '0.6rem', marginInline: isMobile ? 'auto' : '0' }} />
        </div>

        <motion.div
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsModalOpen(true)}
          style={{
            padding: isMobile ? '1rem 2.5rem' : '0.6rem 1.6rem',
            background: 'rgba(139, 92, 246, 0.8)',
            borderRadius: '100px',
            color: '#fff',
            fontSize: isMobile ? '1rem' : '0.85rem',
            fontWeight: 900,
            cursor: 'pointer',
            boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
            marginBottom: '5px',
            border: 'none',
            width: isMobile ? '100%' : 'auto',
            textAlign: 'center'
          }}
        >
          GET IN TOUCH
        </motion.div>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.1fr 0.9fr',
        gap: isMobile ? '2rem' : '6rem',
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto',
        zIndex: 10,
        alignItems: 'center'
      }}>

        <div style={{
          position: 'relative',
          height: isMobile ? '350px' : '450px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d'
        }}>
          {/* Main 3D Tilted Card - NOW A CIRCLE */}
          <TiltCard
            style={{
              padding: isMobile ? '1.2rem' : '2rem',
              background: isMobile ? 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)' : 'rgba(255, 255, 255, 0.95)',
              borderRadius: '50%', // Circle
              boxShadow: isMobile ? '0 20px 40px rgba(139, 92, 246, 0.15), inset 0 0 0 1px rgba(255,255,255,0.8)' : '0 50px 100px rgba(0,0,0,0.5)',
              border: isMobile ? '1px solid rgba(139, 92, 246, 0.2)' : 'none',
              zIndex: 10,
              width: '220px',
              height: '220px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              cursor: 'pointer'
            }}

          >
            <div style={{ transform: "translateZ(60px)" }}>
              <h3 style={{ fontSize: isMobile ? '0.9rem' : '1.2rem', fontWeight: 900, color: '#111', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>App Development</h3>
              <p style={{ color: 'rgba(0,0,0,0.6)', fontSize: isMobile ? '0.65rem' : '0.8rem', lineHeight: 1.4, fontWeight: 600 }}>
                High-Performance<br />
                Scalable & Secure<br />
                Future-Ready Code
              </p>
            </div>
          </TiltCard>

          {!isMobile && floatingKeywords.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              animate={{
                y: [item.y, item.y - 15, item.y],
                x: [item.x, item.x + 5, item.x],
                rotateZ: [0, 2, 0]
              }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                padding: '0.7rem 1.6rem',
                background: 'rgba(255,255,255,0.92)',
                borderRadius: '100px',
                fontSize: '0.85rem',
                fontWeight: 800,
                color: '#111',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                transform: `translateZ(${item.z}px)`,
                zIndex: item.z > 0 ? 15 : 5
              }}
            >
              {item.text}
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'left' }}>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <p style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '500px',
              fontWeight: 500
            }}>
              Ready to bring your ideas to life? From complex GitHub repos to massive production systems — our team is here to support your journey.
            </p>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
              gap: isMobile ? '0.8rem' : '1.2rem' 
            }}>

              <motion.a
                href="https://wa.me/923160598869"
                target="_blank"
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)', borderColor: 'var(--primary)' }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: isMobile ? '1rem' : '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', gap: '1rem', transition: 'all 0.3s ease' }}
              >
                <div style={{ width: isMobile ? '40px' : '45px', height: isMobile ? '40px' : '45px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <svg width={isMobile ? "20" : "24"} height={isMobile ? "20" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', fontWeight: 800, color: '#fff' }}>WhatsApp</h4>
                  <p style={{ margin: '0.1rem 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.8rem' }}>03160598869</p>
                </div>
              </motion.a>


              <motion.a
                href="mailto:iqblazaheer759@gmail.com"
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)', borderColor: 'var(--accent)' }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: isMobile ? '1rem' : '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', gap: '1rem', transition: 'all 0.3s ease' }}
              >
                <div style={{ width: isMobile ? '40px' : '45px', height: isMobile ? '40px' : '45px', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}>
                  <svg width={isMobile ? "20" : "24"} height={isMobile ? "20" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', fontWeight: 800, color: '#fff' }}>Email</h4>
                  <p style={{ margin: '0.1rem 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.8rem' }}>iqblazaheer759@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                href="https://github.com/zaheer-iqbal"
                target="_blank"
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)', borderColor: 'var(--primary)' }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: isMobile ? '1rem' : '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', gap: '1rem', transition: 'all 0.3s ease' }}
              >
                <div style={{ width: isMobile ? '40px' : '45px', height: isMobile ? '40px' : '45px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <svg width={isMobile ? "20" : "24"} height={isMobile ? "20" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', fontWeight: 800, color: '#fff' }}>GitHub</h4>
                  <p style={{ margin: '0.1rem 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.8rem' }}>@zaheer-iqbal</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:03160598869"
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)', borderColor: 'var(--accent)' }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: isMobile ? '1rem' : '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', gap: '1rem', transition: 'all 0.3s ease', cursor: 'pointer' }}
              >
                <div style={{ width: isMobile ? '40px' : '45px', height: isMobile ? '40px' : '45px', background: 'rgba(14, 165, 233, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', flexShrink: 0 }}>
                  <svg width={isMobile ? "20" : "24"} height={isMobile ? "20" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', fontWeight: 800, color: '#fff' }}>Phone</h4>
                  <p style={{ margin: '0.1rem 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.8rem' }}>03160598869</p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/zaheer-iqbal-688a87210/"
                target="_blank"
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)', borderColor: 'var(--primary)' }}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', padding: isMobile ? '1rem' : '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.05)', gap: '1rem', transition: 'all 0.3s ease' }}
              >
                <div style={{ width: isMobile ? '40px' : '45px', height: isMobile ? '40px' : '45px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <svg width={isMobile ? "20" : "24"} height={isMobile ? "20" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', fontWeight: 800, color: '#fff' }}>LinkedIn</h4>
                  <p style={{ margin: '0.1rem 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.8rem' }}>Zaheer Iqbal</p>
                </div>
              </motion.a>

            </div>
          </motion.div>
        </div>

      </div>

      <HireMeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default ContactSection;
