import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { motion } from 'framer-motion';
import useMobile from '../hooks/useMobile';

// Force Reload: 2026-04-20T13:47:35
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const TravelAvatar = () => {
  const avatarRef = useRef(null);
  const containerRef = useRef(null);
  const isMobile = useMobile(768);

  useEffect(() => {
    if (isMobile) return; // Disable on mobile for performance and layout reasons

    const ctx = gsap.context(() => {
      const avatar = avatarRef.current;
      
      // Points where the avatar should travel
      // We target specific IDs added to the sections
      const targets = [
        '#services-marker',
        '#experience-marker',
        '#whyhireme-marker',
        '#projects-marker',
        '#contact-marker'
      ];

      const points = targets.map(selector => {
        const target = document.querySelector(selector);
        if (!target) return null;
        
        const rect = target.getBoundingClientRect();
        const parentRect = containerRef.current.getBoundingClientRect();
        
        return {
          x: rect.left + rect.width / 2 - parentRect.left,
          y: rect.top + rect.height / 2 - parentRect.top
        };
      }).filter(p => p !== null);

      if (points.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          ease: "none"
        }
      });

      tl.to(avatar, {
        motionPath: {
          path: points,
          curviness: 1.5,
          autoRotate: true
        },
        duration: 10,
        ease: "none"
      });
      
      // Scale and Rotation effects during travel
      tl.to(avatar, {
        scale: 1.2,
        duration: 2,
        repeat: 5,
        yoyo: true,
        ease: "sine.inOut"
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 50,
        overflow: 'hidden'
      }}
    >
      <div 
        ref={avatarRef}
        style={{
          position: 'absolute',
          top: '40%',
          left: '30%',
          width: '100px',
          height: '100px',
          zIndex: 100,
          willChange: 'transform'
        }}
      >
        {/* Futuristic Tech Pod for Avatar */}
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '2px solid var(--accent-primary)',
          background: 'rgba(2, 6, 23, 0.8)',
          backdropFilter: 'blur(10px)',
          padding: '5px',
          boxShadow: '0 0 30px var(--accent-primary), inset 0 0 20px var(--accent-primary)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* COOL TEXT: Glitchy System Tag */}
          <div style={{
            fontSize: '14px',
            fontWeight: '900',
            color: 'var(--accent-primary)',
            textShadow: '0 0 10px var(--accent-primary)',
            fontFamily: 'Orbitron, sans-serif',
            textAlign: 'center',
            lineHeight: 1.2,
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2px'
          }}>
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 0.1, repeat: Infinity, repeatDelay: Math.random() * 5 }}
            >
              [ZI_SYSTEM]
            </motion.span>
            <span style={{ fontSize: '7px', opacity: 0.6, letterSpacing: '0.2rem' }}>CORE_ACTIVE</span>
          </div>

          {/* Animated Scanning Line inside pod */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            background: 'var(--accent-primary)',
            boxShadow: '0 0 10px var(--accent-primary)',
            zIndex: 5,
            animation: 'pod-scan 3s infinite linear'
          }} />
          
          {/* Subtle Circuit Lines Background inside pod */}
          <div style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.1,
            background: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 L20 10 M10 0 L10 20' fill='none' stroke='%2338bdf8' stroke-width='0.5'/%3E%3C/svg%3E")`,
            zIndex: 1
          }} />
          
          {/* HUD Brackets around Pod */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '15px', height: '15px', borderTop: '2px solid var(--accent-primary)', borderLeft: '2px solid var(--accent-primary)' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '15px', height: '15px', borderBottom: '2px solid var(--accent-primary)', borderRight: '2px solid var(--accent-primary)' }} />
        </div>
        
        {/* Trailing Signal (CSS) */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '150%',
          height: '150%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
          zIndex: -1
        }} />
      </div>

      <style>{`
        @keyframes pod-scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default TravelAvatar;
