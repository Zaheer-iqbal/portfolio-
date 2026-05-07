import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { projects } from '../data/projectsData';
import useMobile from '../hooks/useMobile';

const ArrowUpRightIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
);

const CodeIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
);

const LayersIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
);

const CpuIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="16" height="16" x="4" y="4" rx="2" /><rect width="6" height="6" x="9" y="9" rx="1" /><path d="M15 2v2" /><path d="M15 20v2" /><path d="M2 15h2" /><path d="M2 9h2" /><path d="M20 15h2" /><path d="M20 9h2" /><path d="M9 2v2" /><path d="M9 20v2" /></svg>
);

const SmartphoneIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" /></svg>
);

const ShieldIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);

const ZapIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 14.71 13.44 4 11 10.5h9L10.56 21.2 13 14.71z" /></svg>
);

const TerminalIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="4 17 10 11 4 5" /><line x1="12" x2="20" y1="19" y2="19" /></svg>
);

const DatabaseIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></svg>
);

const XIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);

const ExternalLinkIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" /></svg>
);

const ActivityIcon = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
);

const ProjectModal = ({ project, onClose }) => {
  const isMobile = useMobile(768);
  const [currentIdx, setCurrentIdx] = useState(0);

  // Auto-playing slider logic
  React.useEffect(() => {
    if (!project || project.screenshots.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx(prev => (prev + 1) % project.screenshots.length);
    }, 4000); // 4 seconds per slide
    return () => clearInterval(interval);
  }, [project]);

  if (!project) return null;

  const nextImg = () => setCurrentIdx(prev => (prev + 1) % project.screenshots.length);
  const prevImg = () => setCurrentIdx(prev => (prev - 1 + project.screenshots.length) % project.screenshots.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 10, 20, 0.95)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isMobile ? '0' : '2rem',
        backdropFilter: 'blur(20px)'
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 40, opacity: 0 }}
        style={{
          width: '100%',
          maxWidth: '850px',
          height: isMobile ? '100%' : 'auto',
          maxHeight: isMobile ? '100vh' : '90vh',
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(30px)',
          border: isMobile ? 'none' : '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: isMobile ? '0' : '2rem',
          overflowY: 'auto',
          position: 'relative',
          boxShadow: '0 50px 100px rgba(0, 0, 0, 0.8)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            zIndex: 100,
            background: 'rgba(56, 189, 248, 0.1)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: 'var(--accent-primary)',
            cursor: 'pointer',
            padding: '0.6rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <XIcon size={20} />
        </button>

        {/* --- TOP ROW: CINEMATIC CAROUSEL --- */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: isMobile ? '4/3' : '16/9', background: '#000', overflow: 'hidden' }}>
          <AnimatePresence mode='wait'>
            <motion.img
              key={currentIdx}
              src={project.screenshots[currentIdx]}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AnimatePresence>

          {/* Subtle Progress Indicators (Dots) */}
          <div style={{
            position: 'absolute',
            bottom: '1rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '0.5rem',
            zIndex: 10
          }}>
            {project.screenshots.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === currentIdx ? '20px' : '6px',
                  height: '6px',
                   background: i === currentIdx ? 'var(--accent-primary)' : 'rgba(255,255,255,0.3)',
                  borderRadius: '3px',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>

          {/* Subdued Gradient Overlays */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,12,1) 0%, transparent 20%)', zIndex: 1 }} />
        </div>

        {/* --- BOTTOM ROW: PROJECT INFO --- */}
        <div style={{ padding: isMobile ? '2rem 1.5rem' : '3rem' }}>
          {/* Header Row: Title Only */}
          <div style={{
            marginBottom: '2rem',
             borderBottom: '1px solid rgba(56, 189, 248, 0.1)',
            paddingBottom: '1rem'
          }}>
            <h2 className="metallic-text" style={{
              fontSize: isMobile ? '2.2rem' : '3rem',
              fontWeight: 900,
              lineHeight: 1.1,
              margin: 0
            }}>
              {project.title.toUpperCase()}
            </h2>
          </div>

          {/* Description Block */}
          <p style={{
            color: 'rgba(148, 163, 184, 0.9)',
            fontSize: isMobile ? '0.95rem' : '1.1rem',
            lineHeight: 1.6,
            marginBottom: '2.5rem',
             borderLeft: '2px solid rgba(56, 189, 248, 0.2)',
            paddingLeft: '1.2rem'
          }}>
            {project.desc}
          </p>

          {/* Core Architecture Block (Tags) */}
          <div style={{ marginBottom: '2.5rem' }}>
             <h4 style={{ fontSize: '10px', color: 'var(--accent-primary)', fontWeight: 'bold', letterSpacing: '0.1rem', marginBottom: '1.2rem' }}>CORE_ARCHITECTURE</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {project.tech.map(t => (
                <span key={t} style={{
                  padding: '0.4rem 0.8rem',
                  fontSize: '10px',
                  fontWeight: 'bold',
                   background: 'rgba(56, 189, 248, 0.05)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  color: '#fff',
                  borderRadius: '2px'
                }}>{t}</span>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectCard = ({ project, onOpen }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -8 }}
      style={{
        position: 'relative',
        height: '420px',
        overflow: 'hidden',
        cursor: 'pointer',
         background: '#020617',
        border: '1px solid rgba(148, 163, 184, 0.1)',
        borderRadius: '1rem'
      }}
    >
      {/* Interactive Border Beam */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          position: 'absolute',
          inset: 0,
           border: '2px solid var(--accent-primary)',
          borderRadius: '4px',
          zIndex: 8,
          pointerEvents: 'none',
           maskImage: 'linear-gradient(90deg, var(--accent-primary), transparent 20%, transparent 80%, var(--accent-primary))',
          WebkitMaskImage: 'linear-gradient(90deg, var(--accent-primary), transparent 20%, transparent 80%, var(--accent-primary))'
        }}
      />
      {/* Background Image: Removed zoom to keep it stable */}
      {/* Background Image Overlay */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img src={project.img} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, transition: 'all 0.5s ease', imageRendering: 'auto' }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(2, 6, 23, 0.9) 0%, rgba(2, 6, 23, 0.2) 50%, transparent 100%)'
        }} />
      </div>

      {/* Trending: Scanner Line Effect */}
      <motion.div
        initial={{ top: '-10%' }}
        whileHover={{ top: '110%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--accent-primary), transparent)',
          boxShadow: '0 0 15px var(--accent-primary)',
          zIndex: 9,
          opacity: 0.6,
          pointerEvents: 'none'
        }}
      />

      {/* Content Overlay */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        height: '100%', 
        padding: '1.5rem', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'flex-end' 
      }}>
        <motion.div
          style={{
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            padding: '1.5rem',
            borderRadius: '1rem',
            border: '1px solid rgba(56, 189, 248, 0.1)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Spotlight Glow (Internal to text box) */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background: useMotionTemplate`radial-gradient(150px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.15), transparent 80%)`,
              pointerEvents: 'none',
              zIndex: 0
            }}
          />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '10px', color: 'var(--accent-primary)', fontWeight: '900', letterSpacing: '0.2rem' }}>{project.serial}</span>
              <div style={{ height: '1px', flex: 1, background: 'rgba(56, 189, 248, 0.2)' }} />
            </div>
            <motion.h3 
              className="metallic-text" 
              whileHover={{ x: [0, -2, 2, -2, 2, 0] }}
              transition={{ duration: 0.2, repeat: Infinity }}
              style={{ 
                fontSize: '1.8rem', 
                fontWeight: '900', 
                margin: 0, 
                lineHeight: 1.1,
                textShadow: '0 0 20px rgba(56, 189, 248, 0.3)'
              }}
            >
              {project.title.toUpperCase()}
            </motion.h3>
            
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              marginTop: '1rem',
              opacity: 0.8
            }}>
              {project.tech.slice(0, 2).map(t => (
                <span key={t} style={{ fontSize: '8px', color: 'var(--accent-primary)', fontWeight: 'bold', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '2px 6px', borderRadius: '2px' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Corner */}
       <div style={{ position: 'absolute', top: '10px', right: '10px', width: '30px', height: '30px', borderRight: '1px solid rgba(56, 189, 248, 0.3)', borderTop: '1px solid rgba(56, 189, 248, 0.3)', zIndex: 6 }} />
    </motion.div>
  );
};

const BentoProjects = ({ selectedProject, onCloseProject, onSelectProject }) => {
  const isIpadMini = useMobile(813);
  const isMobile = useMobile(768);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="projects" style={{
      padding: isMobile ? '3rem 1rem' : '4rem 2rem 1rem 2rem',
      backgroundColor: '#050505',
      position: 'relative',
      overflow: 'hidden',
      scrollMarginTop: '120px'
    }}>
      <div className="circuit-mesh" style={{ opacity: 0.1 }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto', position: 'relative' }}>
        {/* Motion Path Marker */}
        <div id="projects-marker" style={{ position: 'absolute', top: '20%', right: '10%', width: '1px', height: '1px', opacity: 0 }} />

        {/* SECTION HEADER: CLEAN TYPOGRAPHY */}
        <div style={{
          marginBottom: isMobile ? '3rem' : '5rem',
          textAlign: 'left',
          position: 'relative'
        }}>
          <h2 className="metallic-text" style={{
            fontSize: isMobile ? '3.5rem' : (isIpadMini ? '6rem' : 'clamp(3rem, 12vw, 7rem)'),
            fontWeight: 900,
            margin: 0,
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}>
            PROJECTS
          </h2>
        </div>

        {/* 3-Column Grid (Forced) */}
        {/* 3-Column Grid with Staggered Entrance */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2.5rem'
          }} 
          className="projects-grid-v2"
        >
          {projects.map((p) => (
            <motion.div
              key={p.serial}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 30 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
              }}
            >
              <ProjectCard project={p} onOpen={() => onSelectProject(p)} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (max-width: 1200px) {
          .projects-grid-v2 { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .projects-grid-v2 { grid-template-columns: 1fr !important; }
        }
      `}} />

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={onCloseProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default BentoProjects;
