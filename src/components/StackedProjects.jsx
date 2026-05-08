import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { projects } from '../data/projectsData';
import useMobile from '../hooks/useMobile';
import gsap from 'gsap';

const StackedCard = ({ project, index, totalProjects, progress }) => {
  const isTablet = useMobile(1024);
  const isMobile = useMobile(768);

  const range = [index * (1 / totalProjects), 1];
  const targetScale = 1 - ((totalProjects - index) * (isMobile ? 0.03 : 0.04));
  const scale = useTransform(progress, range, [1, targetScale]);

  // Refined sticky top for mobile to avoid header overlap
  const stickyTop = isMobile
    ? `calc(80px + ${index * 12}px)`
    : isTablet
      ? `calc(100px + ${index * 20}px)`
      : `calc(12vh + ${index * 30}px)`;


  return (
    <motion.div
      style={{
        position: 'sticky',
        top: stickyTop,
        backgroundColor: '#050505',
        borderRadius: isMobile ? '20px' : '40px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: isMobile ? '1.5rem' : isTablet ? '2rem' : '4rem',
        width: '100%',
        maxWidth: '1300px',
        // Auto height on mobile for content flexibility
        height: isMobile ? 'auto' : isTablet ? '50vh' : '80vh',
        margin: '0 auto',
        marginBottom: isMobile ? '2rem' : '12vh',
        display: 'flex',
        flexDirection: isTablet ? 'column' : 'row',
        overflow: 'hidden',
        scale,
        transformOrigin: 'top center',
        boxShadow: '0 -20px 50px rgba(0,0,0,0.7)',
        gap: isMobile ? '1.5rem' : '4rem',
        zIndex: index
      }}
    >
      {/* Left Side: Specific Project Details */}
      <div style={{
        flex: isTablet ? 'none' : '1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        height: isTablet ? 'auto' : '100%',
        zIndex: 10,
        overflow: 'hidden'
      }}>
        <span style={{
          fontSize: isMobile ? '10px' : '13px',
          color: 'var(--primary)',
          fontWeight: 800,
          marginBottom: '0.4rem',
          letterSpacing: '3px'
        }}>
          {String(index + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
        </span>
        <h3 style={{
          fontSize: isMobile ? '1.3rem' : isTablet ? '2rem' : '3.5rem',
          fontWeight: 900,
          margin: '0 0 0.6rem 0',
          color: '#fff',
          lineHeight: 1.1
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: isMobile ? '13px' : '16px',
          color: 'rgba(255,255,255,0.7)',
          maxWidth: '500px',
          margin: '0 0 1.5rem 0',
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: isMobile ? 2 : 4,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {project.desc}
        </p>

        {/* Tech Tags - Compact on mobile */}
        <div style={{
          display: 'flex',
          gap: '0.6rem',
          flexWrap: 'wrap',
          marginBottom: isMobile ? '1.5rem' : '2.5rem'
        }}>
          {project.tech.slice(0, isMobile ? 3 : project.tech.length).map((t, i) => (
            <span 
              key={i} 
              onMouseEnter={(e) => {
                gsap.to(e.target, { rotateY: 360, scale: 1.1, duration: 0.6, ease: 'power2.out' });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.target, { rotateY: 0, scale: 1, duration: 0.6, ease: 'power2.out' });
              }}
              style={{
                padding: '0.4rem 1rem',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'rgba(255,255,255,0.8)',
                background: 'rgba(255,255,255,0.03)',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                display: 'inline-block',
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* View Live Button */}
        <div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: isMobile ? '0.6rem 1.5rem' : '0.8rem 2.5rem',
              borderRadius: '100px',
              background: '#eab308',
              color: '#000',
              border: 'none',
              fontWeight: 900,
              fontSize: isMobile ? '12px' : '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            Live <span>↗</span>
          </motion.button>
        </div>
      </div>

      {/* Right Side: Image Showcase */}
      <div style={{
        flex: isTablet ? '1' : 'none',
        width: isTablet ? '100%' : 'auto',
        position: 'relative',
        borderRadius: isMobile ? '12px' : '24px',
        overflow: 'hidden',
        background: '#111',
        border: '1px solid rgba(255,255,255,0.05)',
        minHeight: isMobile ? '250px' : 'auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <motion.img
          src={project.img}
          alt={project.title}
          style={{
            height: '100%',
            width: 'auto',
            maxWidth: '100%',
            objectFit: 'contain',
            scale: useTransform(progress, range, [1, 1.1])
          }}
        />
      </div>
    </motion.div>
  );
};

const StackedProjects = () => {
  const containerRef = useRef(null);
  const isMobile = useMobile(1024);
  const isTablet = isMobile;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });


  return (
    <section id="projects" style={{ backgroundColor: '#000', position: 'relative', overflow: 'visible' }}>

      {/* Intro Header */}
      <div style={{ padding: isTablet ? '3rem 1.5rem 1rem 1.5rem' : '6rem 4rem 2rem 4rem', maxWidth: '1300px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '4rem',
          fontWeight: 900,
          color: '#fff',
          margin: 0,
          lineHeight: 1,
          letterSpacing: '-2px',
          textTransform: 'uppercase'
        }}>
          PROJECTS
        </h2>
        <div style={{ width: '60px', height: '4px', background: 'var(--primary)', marginTop: '1rem' }} />
      </div>

      {/* Increased height for mobile scroll stacking */}
      <div ref={containerRef} style={{
        position: 'relative',
        paddingBottom: isMobile ? '10vh' : '20vh',
        padding: isTablet ? '0 1rem' : '0 4rem',
        minHeight: isMobile ? `${projects.length * 80}vh` : `${projects.length * 100}vh`
      }}>
        {projects.map((project, index) => {
          return (
            <StackedCard
              key={index}
              index={index}
              totalProjects={projects.length}
              project={project}
              progress={scrollYProgress}
            />
          );
        })}
      </div>
    </section>
  );
};

export default StackedProjects;
