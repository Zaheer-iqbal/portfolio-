import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMobile from '../hooks/useMobile';

const experiences = [
  {
    year: "2026 - Present",
    role: "Senior Flutter Architect",
    company: "Brainex World",
    description: "End-to-end enterprise supply management system digitizing steel, sand, crush, and cement operations with real-time inventory and customer ledgers.",
    skills: ["Flutter", "Dart", "Firebase", "State Mgmt"],
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
  },
  {
    year: "2025 - 2025",
    role: "Mobile Solutions Engineer",
    company: "Brainex World",
    description: "Developing high-performance cross-platform applications with complex API integrations and native device feature accessibility.",
    skills: ["REST API", "JWT Auth", "MongoDB", "Stripe"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
  {
    year: "2025 - 2025",
    role: "Development Specialist",
    company: "Urraan",
    description: "Collaborated on industrial-scale software solutions focusing on scalability, security, and exceptional user experience.",
    skills: ["Clean Code", "Git Flow", "Agile", "UI/UX Pro"],
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
  }
];

const ExperienceSection = () => {
  const isMobile = useMobile(1024);
  const targetRef = useRef(null);

  // Track vertical scroll to animate horizontal position
  const { scrollYProgress } = useScroll({
    target: targetRef
  });

  // Map scroll progress to horizontal translation
  // With 3 cards, we move from 0 to -200% of the card width (roughly)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-160vw"]); // Precise for 75vw cards + 5vw gap

  return (
    <section
      ref={targetRef}
      id="experience"
      style={{
        height: isMobile ? 'auto' : '400vh',
        position: 'relative',
        backgroundColor: 'transparent',
        padding: isMobile ? '4rem 0' : '0'
      }}
    >
      <div style={{
        position: isMobile ? 'relative' : 'sticky',
        top: 0,
        height: isMobile ? 'auto' : '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isMobile ? '2rem 1.5rem' : '0 8%',
        overflow: 'hidden'
      }}>
        {/* Section Heading */}
        <div style={{ marginBottom: isMobile ? '2rem' : '4rem' }}>
          <h2 style={{
            fontSize: isMobile ? '2rem' : '4rem',
            fontWeight: 900,
            color: '#fff',
            margin: 0,
            lineHeight: 1,
            letterSpacing: '-2px',
            textTransform: 'uppercase'
          }}>
            EXPERIENCE
          </h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--primary)', marginTop: '1rem' }} />
        </div>

        {/* Horizontal Container (Desktop) or Vertical Stack (Mobile) */}
        <motion.div style={{
          x: isMobile ? 0 : x,
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '1.5rem' : '5vw',
          padding: isMobile ? '0' : '0 10vw',
          width: isMobile ? '100%' : 'auto'
        }}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              style={{
                width: isMobile ? '100%' : '75vw',
                height: isMobile ? 'auto' : '70vh',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: isMobile ? '24px' : '40px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(30px)',
                padding: isMobile ? '1.5rem' : '4rem',
                gap: isMobile ? '1.2rem' : '3rem',
                flexDirection: isMobile ? 'column' : 'row',
                position: 'relative',
                boxShadow: '0 50px 100px rgba(0,0,0,0.3)',
                marginBottom: isMobile ? '1rem' : '0'
              }}
            >
              {/* Left Column: Text */}
              <div style={{ flex: 1.2, textAlign: 'left', width: '100%' }}>
                <h2 style={{
                  fontSize: isMobile ? '1.2rem' : '3rem',
                  fontWeight: 900,
                  color: '#fff',
                  marginBottom: '0.4rem',
                  textTransform: 'uppercase',
                  lineHeight: 1.2
                }}>
                  {exp.company}
                </h2>
                <h3 style={{
                  color: 'var(--primary)',
                  fontSize: isMobile ? '0.8rem' : '1.2rem',
                  fontWeight: 800,
                  letterSpacing: '1px',
                  marginBottom: isMobile ? '1rem' : '2rem'
                }}>
                  {exp.role} / {exp.year}
                </h3>

                <p style={{
                  fontSize: isMobile ? '0.85rem' : '1.1rem',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.5,
                  marginBottom: isMobile ? '1.5rem' : '2.5rem',
                  maxWidth: '600px'
                }}>
                  {exp.description}
                </p>
                {/* VVIP Pills */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {exp.skills.map((skill, i) => (
                    <div key={i} style={{
                      padding: isMobile ? '0.3rem 0.8rem' : '0.4rem 1.2rem',
                      background: 'rgba(241, 245, 249, 0.98)',
                      borderRadius: '100px',
                      color: '#1e293b',
                      fontWeight: 800,
                      fontSize: isMobile ? '0.65rem' : '0.75rem',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                    }}>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Image */}
              <div style={{
                flex: 1,
                height: isMobile ? '180px' : '100%',
                width: '100%',
                borderRadius: isMobile ? '16px' : '30px',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <img
                  src={exp.img}
                  alt={exp.company}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Counter Indicator */}
              <div style={{
                position: 'absolute',
                top: isMobile ? '0.8rem' : '2rem',
                right: isMobile ? '1rem' : '3rem',
                fontSize: isMobile ? '1.5rem' : '4rem',
                fontWeight: 900,
                color: 'rgba(255,255,255,0.03)'
              }}>
                0{index + 1}
              </div>
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
};

export default ExperienceSection;
