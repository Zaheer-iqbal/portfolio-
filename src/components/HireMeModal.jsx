import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const XIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);

const CornerBracket = ({ position }) => {
  const isTop = position.includes('top');
  const isLeft = position.includes('left');
  return (
    <div style={{
      position: 'absolute',
      width: '24px',
      height: '24px',
      [isTop ? 'top' : 'bottom']: '10px',
      [isLeft ? 'left' : 'right']: '10px',
      borderTop: isTop ? '3px solid var(--primary)' : 'none',
      borderBottom: !isTop ? '3px solid var(--primary)' : 'none',
      borderLeft: isLeft ? '3px solid var(--primary)' : 'none',
      borderRight: !isLeft ? '3px solid var(--primary)' : 'none',
      zIndex: 2,
      opacity: 0.8,
      boxShadow: '0 0 15px var(--primary)'
    }} />
  );
};

const FormInput = ({ label, type = "text", placeholder, value, onChange, required, isTextArea }) => {
  const isMobile = useMobile(1024);

  const [isFocused, setIsFocused] = useState(false);
  const Component = isTextArea ? 'textarea' : 'input';


  return (
    <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
      <label style={{ 
        display: 'block', 
        fontSize: '11px', 
        fontWeight: '900', 
        color: isFocused ? 'var(--primary)' : 'rgba(255,255,255,0.3)', 
        marginBottom: '10px', 
        letterSpacing: '0.2rem',
        textTransform: 'uppercase',
        transition: 'all 0.3s ease'
      }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <Component
          required={required}
          type={type}
          rows={isTextArea ? 4 : undefined}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderBottom: `2px solid ${isFocused ? 'var(--primary)' : 'rgba(255, 255, 255, 0.1)'}`,
            borderRadius: '16px',
            outline: 'none',
            color: '#fff',
            padding: isMobile ? '0.8rem 1rem' : '1.2rem',
            fontSize: '14px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            resize: 'none'
          }}

        />
      </div>
    </div>
  );
};

const HireMeModal = ({ isOpen, onClose }) => {
  const isMobile = useMobile(1024);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (isMobile) return;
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsTransmitting(true);
    setTimeout(() => {
      setIsTransmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
          padding: isMobile ? '1rem' : '2rem',
          perspective: '1500px'
        }}>
          {/* Backdrop with Neural Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at center, rgba(10, 10, 30, 0.8) 0%, rgba(2, 6, 23, 0.98) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          />

          {/* 3D Tilted Modal Container */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            style={{
              width: '100%',
              maxWidth: '550px',
              maxHeight: isMobile ? '90vh' : 'auto', // Prevent overflow on small screens
              rotateX: isMobile ? 0 : rotateX,
              rotateY: isMobile ? 0 : rotateY,
              transformStyle: 'preserve-3d',
              position: 'relative',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{
              background: 'rgba(15, 23, 42, 0.9)', // More solid for readability
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: isMobile ? '24px' : '40px',
              padding: isMobile ? '1.5rem' : '3.5rem',
              boxShadow: '0 50px 100px rgba(0, 0, 0, 0.8), inset 0 0 80px rgba(139, 92, 246, 0.05)',
              position: 'relative',
              overflowX: 'hidden',
              overflowY: 'auto', // Enable scroll for long forms on mobile
              transform: isMobile ? 'none' : 'translateZ(50px)',
              scrollbarWidth: 'none', // Hide scrollbar for clean look
              msOverflowStyle: 'none'
            }}>
              {/* Hide scanner on mobile for performance and clarity */}
              {!isMobile && (
                <motion.div 
                  initial={{ top: '-100%' }}
                  animate={{ top: '200%' }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--primary), transparent)',
                    boxShadow: '0 0 20px var(--primary)',
                    zIndex: 5,
                    opacity: 0.4
                  }}
                />
              )}


              <CornerBracket position="top-left" />
              <CornerBracket position="top-right" />
              <CornerBracket position="bottom-left" />
              <CornerBracket position="bottom-right" />

              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', transform: 'translateZ(30px)' }}>
                <div>
                  <h3 style={{ 
                    fontSize: isMobile ? '1.5rem' : '2.2rem', 
                    fontWeight: '900', 
                    color: '#fff', 
                    margin: 0, 
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase'
                  }}>
                    GET IN <span style={{ color: 'var(--primary)', filter: 'drop-shadow(0 0 10px var(--primary))' }}>TOUCH</span>
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: isMobile ? '0.75rem' : '0.85rem', marginTop: '0.4rem', fontWeight: 600 }}>
                    Have a project in mind? Let's build it together.
                  </p>
                </div>

                <motion.button
                  whileHover={{ rotate: 90, scale: 1.1, background: 'var(--primary)', color: '#fff' }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    border: 'none', 
                    color: 'rgba(255,255,255,0.5)', 
                    cursor: 'pointer', 
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease' 
                  }}
                >
                  <XIcon size={20} />
                </motion.button>
              </div>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ textAlign: 'center', padding: '2rem 0', transform: 'translateZ(40px)' }}
                >
                  <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: '50%', 
                    background: 'rgba(139, 92, 246, 0.1)', 
                    border: '2px solid var(--primary)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 2rem auto',
                    boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)'
                  }}>
                    <motion.svg 
                      width="32" 
                      height="32" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="var(--primary)" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </motion.svg>
                  </div>
                  <h4 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: '900', marginBottom: '0.5rem' }}>MESSAGE SENT!</h4>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Thank you for reaching out. <br /> I'll respond within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ transform: 'translateZ(20px)' }}>
                  <FormInput 
                    label="Name" 
                    placeholder="Zaheer Iqbal" 
                    value={formData.name} 
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                    required 
                  />
                  <FormInput 
                    label="Email" 
                    type="email" 
                    placeholder="zaheer@example.com" 
                    value={formData.email} 
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                    required 
                  />
                  <FormInput 
                    label="Message" 
                    isTextArea 
                    placeholder="State your objective..." 
                    value={formData.message} 
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                    required 
                  />

                  <motion.button
                    disabled={isTransmitting}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px var(--primary)' }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    style={{
                      width: '100%',
                      background: 'var(--primary)',
                      color: '#fff',
                      border: 'none',
                      padding: '1.2rem',
                      fontWeight: '900',
                      fontSize: '14px',
                      borderRadius: '16px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2rem',
                      cursor: isTransmitting ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '1rem',
                      marginTop: '1rem',
                      boxShadow: '0 10px 20px rgba(139, 92, 246, 0.3)'
                    }}
                  >
                    {isTransmitting ? "SENDING..." : "SEND MESSAGE"}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HireMeModal;
