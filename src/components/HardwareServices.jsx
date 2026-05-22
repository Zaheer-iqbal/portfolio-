import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import useMobile from '../hooks/useMobile';
import mobileAppVideo from '../assets/app.inrto.mp4';
import webVideo from '../assets/web intro.mp4';

const servicesFeatures = [
  {
    title: "Mobile Apps",
    icon: "📱",
    video: mobileAppVideo, // Using the imported video file
    img: "https://images.unsplash.com/photo-1616353110472-fb387c61ac92?q=80&w=800&auto=format&fit=crop",
    label: "MOBILE VVIP"
  },
  {
    title: "Website Development",
    icon: "🌐",
    video: webVideo,
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    label: "WEB 3.0"
  },
  {
    title: "Responsive Sites",
    icon: "💻",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    label: "RESPONSIVE"
  },
  {
    title: "UI/UX Design",
    icon: "🎨",
    img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&auto=format&fit=crop",
    label: "UI/UX PRO"
  }
];

const HardwareServices = () => {
  const isMobile = useMobile(1024);
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track scroll progress of the entire section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress to activeIndex (0 to 3)
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (isMobile) return; // Disable scroll-lock on mobile for better UX
      const index = Math.floor(latest * servicesFeatures.length);
      if (index >= 0 && index < servicesFeatures.length) {
        setActiveIndex(index);
      }
    });
  }, [scrollYProgress, isMobile]);

  return (
    <section
      ref={containerRef}
      id="services"
      style={{
        backgroundColor: 'transparent',
        height: isMobile ? 'auto' : '300vh', // Enough scroll length for 4 items
        position: 'relative',
        zIndex: 10,
        overflow: 'visible'
      }}
    >
      <div style={{
        position: isMobile ? 'relative' : 'sticky',
        top: 0,
        height: isMobile ? 'auto' : '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isMobile ? '4rem 1.5rem' : '0 8%',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr',
          gap: isMobile ? '3rem' : '5rem',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%'
        }}>

          {/* LEFT Side: Text & Pills */}
          <div style={{ textAlign: 'left' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="reveal-text">
                <span>
              <h2 style={{
                fontSize: isMobile ? '2.5rem' : '4rem',
                fontWeight: 900,
                color: '#fff',
                margin: 0,
                letterSpacing: '-2px',
                textTransform: 'uppercase',
                lineHeight: 1
              }}>
                MY <span style={{ color: 'var(--primary)' }}>SERVICES</span>
              </h2>
              <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '1.5rem 0' }} />
              <p className="fade-up" style={{
                fontSize: isMobile ? '1.1rem' : '1.2rem',
                fontWeight: 400,
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.6,
                marginBottom: '3rem',
                maxWidth: '500px'
              }}>
                Crafting elite digital experiences with precision and passion.
              </p>
                </span>
              </div>
            </motion.div>

            <motion.div
              className="stagger-container"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: isMobile ? '0.6rem' : '1.2rem',
                width: '100%'
              }}
            >
              {servicesFeatures.map((f, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.9 },
                    visible: { opacity: 1, y: 0, scale: 1 }
                  }}
                  onClick={() => setActiveIndex(i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: activeIndex === i ? 'rgba(255,255,255,0.95)' : 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '16px',
                    border: activeIndex === i ? '1px solid var(--primary)' : '1px solid rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(10px)',
                    minHeight: isMobile ? '50px' : '65px',
                    cursor: 'pointer',
                    padding: isMobile ? '0 1rem' : '0 1.2rem',
                    transition: 'all 0.3s ease',
                    boxShadow: activeIndex === i ? '0 10px 20px rgba(0,0,0,0.2)' : 'none'
                  }}
                >
                  <span style={{ fontSize: isMobile ? '1.1rem' : '1.5rem', marginRight: isMobile ? '0.6rem' : '1rem' }}>{f.icon}</span>
                  <span style={{
                    fontSize: isMobile ? '0.8rem' : '0.95rem',
                    fontWeight: 800,
                    color: activeIndex === i ? '#000' : '#fff',
                    letterSpacing: '0.02em'
                  }}>
                    {f.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>

          </div>

          {/* RIGHT Side: Simplified Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'relative',
              height: isMobile ? '350px' : '450px',
              borderRadius: '32px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ width: '100%', height: '100%', position: 'relative' }}
              >
                {servicesFeatures[activeIndex].video ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain', // Show the whole mobile screen
                      borderRadius: '20px',
                      backgroundColor: 'rgba(0,0,0,0.5)', // Subtle backdrop
                      boxShadow: '0 0 50px rgba(var(--primary-rgb), 0.2)'
                    }}
                  >
                    <source src={servicesFeatures[activeIndex].video} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={servicesFeatures[activeIndex].img}
                    alt={servicesFeatures[activeIndex].title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'brightness(1) contrast(1)'
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HardwareServices;
