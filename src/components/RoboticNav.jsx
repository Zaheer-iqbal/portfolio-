import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const ArrowUpRight = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
);

const RoboticNav = ({ onHireClick }) => {
  const isMobile = useMobile(1024);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active tab based on scroll position
      const sections = ['home', 'services', 'experience', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        top: isMobile ? '0.4rem' : '1.5rem',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 2000,
        padding: isMobile ? '0 0.5rem' : '0 1rem'
      }}>

        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          style={{
            width: isMobile ? 'calc(100% - 1.5rem)' : 'auto',
            minWidth: isMobile ? 'none' : '800px',
            background: isMobile ? 'rgba(5, 5, 5, 0.95)' : (scrolled ? 'rgba(5, 5, 5, 0.9)' : 'rgba(5, 5, 5, 0.7)'),
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: isMobile ? '20px' : '100px',
            padding: isMobile ? '0.6rem 1rem' : '0.6rem 0.8rem 0.6rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
            gap: isMobile ? '0.5rem' : '2rem',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            margin: '0 auto'
          }}
        >

          {/* Logo */}
          <div
            onClick={() => scrollToSection('home')}
            style={{
              fontSize: isMobile ? '14px' : '18px',
              fontWeight: '900',
              color: '#fff',
              cursor: 'pointer',
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? '0.4rem' : '0.6rem',
              textTransform: 'uppercase'
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: isMobile ? '8px' : '10px', height: isMobile ? '8px' : '10px', background: 'var(--primary)', borderRadius: '2px', rotate: '45deg' }}
            />
            Zaheer
          </div>

          {/* Center Links (Desktop) */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {['home', 'services', 'experience', 'projects', 'contact'].map((item) => (
                <motion.div
                  key={item}
                  onClick={() => scrollToSection(item)}
                  style={{
                    padding: '0.6rem 1.4rem',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: activeTab === item ? '#fff' : 'rgba(255, 255, 255, 0.5)',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    position: 'relative',
                    transition: 'color 0.3s ease'
                  }}
                >
                  {activeTab === item && (
                    <motion.div
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: '100px',
                        zIndex: -1
                      }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {item}
                </motion.div>
              ))}
            </div>
          )}

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (isMobile) {
                  setIsOpen(!isOpen);
                } else {
                  if (onHireClick) onHireClick();
                }
              }}
              style={{
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                padding: isMobile ? '0.5rem 0.8rem' : '0.7rem 1.8rem',
                borderRadius: '100px',
                fontSize: isMobile ? '11px' : '13px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                boxShadow: '0 4px 15px var(--primary-glow)'
              }}
            >
              {isMobile ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>MENU</span>
                  <div style={{ width: '16px', height: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <motion.div animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 5 : 0 }} style={{ height: '2px', background: '#fff', width: '100%' }} />
                    <motion.div animate={{ opacity: isOpen ? 0 : 1 }} style={{ height: '2px', background: '#fff', width: '100%' }} />
                    <motion.div animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -5 : 0 }} style={{ height: '2px', background: '#fff', width: '100%' }} />
                  </div>
                </div>
              ) : (
                <>Get in Touch <ArrowUpRight size={14} /></>
              )}
            </motion.button>

          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              top: '5rem',
              left: '1rem',
              right: '1rem',
              background: 'rgba(10, 10, 10, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              padding: '1.5rem',
              zIndex: 999,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}
          >
            {['home', 'services', 'experience', 'projects', 'contact'].map((item) => (
              <motion.div
                key={item}
                onClick={() => scrollToSection(item)}
                style={{
                  padding: '1rem',
                  fontSize: '16px',
                  fontWeight: '700',
                  color: activeTab === item ? 'var(--primary)' : 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
                }}
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default RoboticNav;



