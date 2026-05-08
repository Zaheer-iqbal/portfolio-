import React, { useRef, useEffect, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import useMobile from '../hooks/useMobile';
import CyberRiver from './CyberRiver';
import LiquidBackground from './LiquidBackground';
import CyberCore3D from './CyberCore3D';
import flutterLogo from '../assets/images/flutter.png';
import firebaseLogo from '../assets/images/firebase.png';
import apiLogo from '../assets/images/api.png';
import aimlLogo from '../assets/images/aiml.png';
import kotlinLogo from '../assets/images/kotlin.png';
import bgVideo from '../assets/intro2.mp4';
import profileImg from '../assets/images/profile1.png';

const ArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OrisaHero = ({ onProjectSelect, onHoverChange }) => {
  const isMobile = useMobile(1024);
  const containerRef = useRef(null);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const moveX = useTransform(springX, [-500, 500], [-30, 30]);
  const moveY = useTransform(springY, [-500, 500], [-30, 30]);
  const rotateX = useTransform(springY, [-500, 500], [5, -5]);
  const rotateY = useTransform(springX, [-500, 500], [-5, 5]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (onHoverChange) onHoverChange(true);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    if (onHoverChange) onHoverChange(false);
  };

  // Text Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const [isPaused, setIsPaused] = React.useState(false);

  const featureBadges = [
    { icon: flutterLogo, label: "Flutter", delay: 0 },
    { icon: firebaseLogo, label: "Firebase", delay: 5.71 },
    { icon: apiLogo, label: "REST API", delay: 11.42 },
    { icon: kotlinLogo, label: "Kotlin", delay: 17.13 },
    { icon: aimlLogo, label: "AI/ML", delay: 22.84 },
    { icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png", label: "LinkedIn", url: "https://www.linkedin.com/in/zaheer-iqbal-688a87210/", delay: 28.55 },
    { icon: "https://cdn-icons-png.flaticon.com/512/25/25231.png", label: "GitHub", url: "https://github.com/zaheer-iqbal", delay: 34.26 },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        minHeight: isMobile ? '100vh' : '100vh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '5rem 1rem 2rem 1rem' : '0 10%',
        overflow: isMobile ? 'visible' : 'hidden',
        backgroundColor: '#000',
        perspective: '1200px',
        scrollSnapAlign: 'start'
      }}
    >
      {/* Background Video Layer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        opacity: 0.3,
        pointerEvents: 'none'
      }}>
        <video
          autoPlay
          muted
          loop={true}
          playsInline
          onEnded={(e) => { e.target.play(); }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block' // Ensure visibility
          }}
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        {/* Dark Overlay for Contrast */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, transparent 0%, #000 100%)'
        }} />
      </div>

      {/* Glowing Orbs */}
      <motion.div style={{
        position: 'absolute',
        top: '15%',
        left: '5%',
        width: isMobile ? '150px' : '500px',
        height: isMobile ? '150px' : '500px',
        background: 'radial-gradient(circle, rgba(157, 92, 255, 0.15) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        x: useTransform(moveX, x => x * -1.5),
        y: useTransform(moveY, y => y * -1.5),
      }} />

      <motion.div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: isMobile ? '200px' : '600px',
        height: isMobile ? '200px' : '600px',
        background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
        filter: 'blur(100px)',
        pointerEvents: 'none',
        x: useTransform(moveX, x => x * 1.2),
        y: useTransform(moveY, y => y * 1.2),
      }} />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '1400px',
          width: '100%',
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          display: 'flex',
          flexDirection: isMobile ? 'column-reverse' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: isMobile ? '2.5rem' : '4rem'
        }}
      >
        {/* Left Content: Text */}
        <div style={{
          flex: 1,
          maxWidth: '700px',
          paddingTop: isMobile ? '1rem' : '0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: isMobile ? 'center' : 'flex-start',
          zIndex: 20
        }}>
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: isMobile ? 'clamp(1.8rem, 8vw, 2.5rem)' : 'clamp(3.5rem, 6vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: isMobile ? '1rem' : '1.5rem',
              marginTop: '4rem',
              color: 'var(--text-main)',
              letterSpacing: '-0.04em',
              textAlign: isMobile ? 'center' : 'left'
            }}
          >
            ZAHEER <span style={{
              background: 'linear-gradient(to bottom right, #FFFFFF 30%, var(--primary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px var(--primary-glow))'
            }}>IQBAL</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            style={{
              fontSize: isMobile ? '0.9rem' : '1.4rem',
              fontWeight: 700,
              color: 'var(--primary)',
              marginBottom: isMobile ? '1.5rem' : '2.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              justifyContent: isMobile ? 'center' : 'flex-start'
            }}
          >
            {!isMobile && <span style={{ height: '2px', width: '40px', background: 'var(--primary)', display: 'inline-block' }} />}
            FLUTTER DEVELOPER
          </motion.div>

          <motion.p
            variants={itemVariants}
            style={{
              fontSize: isMobile ? '1rem' : '1.2rem',
              color: 'var(--text-dim)',
              lineHeight: 1.6,
              maxWidth: isMobile ? '100%' : '550px',
              marginBottom: isMobile ? '2.5rem' : '3.5rem',
              textAlign: isMobile ? 'center' : 'left',
              fontWeight: 400
            }}
          >
            I turn ideas into beautiful, fast mobile apps using Flutter & Dart. Whether it's smooth animations, real-time features, or scalable backends — I build apps that people actually love to use.
          </motion.p>

          <motion.div variants={itemVariants} style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '1.2rem', 
            justifyContent: isMobile ? 'center' : 'flex-start'
          }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.5)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
              style={{
                padding: '1.2rem 2.5rem',
                fontSize: '16px',
                fontWeight: 700
              }}
            >
              View My Work
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.08)' }}
              onClick={() => {
                window.open('https://wa.me/923160598869', '_blank');
              }}
              style={{
                background: 'transparent',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '1.2rem 2.5rem',
                borderRadius: '100px',
                fontWeight: 600,
                fontSize: '16px',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)'
              }}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </div>

        {/* Right Content: Profile Image & Circular Orbit */}
        <div style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          width: isMobile ? '100%' : 'auto',
          minHeight: isMobile ? '400px' : '600px',
          marginTop: isMobile ? '0' : '2rem'
        }}>
          {/* Central Image Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              width: isMobile ? 'clamp(140px, 45vw, 180px)' : '280px',
              height: isMobile ? 'clamp(140px, 45vw, 180px)' : '280px',
              position: 'relative',
              zIndex: 10
            }}
          >
            <div style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '8px solid rgba(139, 92, 246, 0.2)',
              boxShadow: '0 0 50px rgba(139, 92, 246, 0.3)',
              background: '#050505'
            }}>
              <img src={profileImg} alt="Zaheer Iqbal" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Spinning Glow Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              style={{
                position: 'absolute',
                inset: -15,
                borderRadius: '50%',
                border: '2px dashed var(--primary)',
                opacity: 0.4
              }}
            />
          </motion.div>

          {/* Orbiting Icons SVG Container */}
          <div style={{
            position: 'absolute',
            width: isMobile ? 'min(300px, 95vw)' : '580px',
            height: isMobile ? 'min(300px, 95vw)' : '580px',
            zIndex: 5,
            pointerEvents: 'none'
          }}>
            <svg width="100%" height="100%" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
              <defs>
                <filter id="badgeGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Orbiting Feature Badges */}
              {featureBadges.map((item, index) => (
                <motion.g
                  key={index}
                  animate={isPaused ? "paused" : "animate"}
                  variants={{
                    animate: {
                      offsetDistance: ["0%", "100%"],
                      transition: {
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                        delay: -item.delay
                      }
                    },
                    paused: {}
                  }}
                  style={{
                    offsetPath: isMobile 
                      ? "path('M 300,300 m -160,0 a 160,160 0 1,0 320,0 a 160,160 0 1,0 -320,0')" 
                      : "path('M 300,300 m -210,0 a 210,210 0 1,0 420,0 a 210,210 0 1,0 -420,0')",
                    offsetRotate: '0deg'
                  }}
                >
                  <motion.g
                    whileHover={{ scale: 1.4, zIndex: 100 }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onClick={() => item.url && window.open(item.url, '_blank')}
                    style={{ cursor: 'pointer', pointerEvents: 'all' }}
                  >
                    {/* Glassmorphic Badge */}
                    <rect x="-26" y="-26" width="52" height="52" rx="14" fill="rgba(15, 23, 42, 0.8)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" style={{ backdropFilter: 'blur(10px)' }} />
                    <rect x="-26" y="-26" width="52" height="52" rx="14" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.3" filter="url(#badgeGlow)" />
                    
                    <image href={item.icon} x="-16" y="-16" width="32" height="32" style={{ filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.4))' }} />
                    
                    <text x="0" y="38" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="800" style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}>{item.label}</text>
                  </motion.g>
                </motion.g>
              ))}
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Decorative Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none'
      }} />
    </section>
  );
};

export default OrisaHero;


