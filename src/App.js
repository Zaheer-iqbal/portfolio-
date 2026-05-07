import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

import AmbientAurora from './components/AmbientAurora';
import StackedProjects from './components/StackedProjects';
import ContactSection from './components/ContactSection';
import HardwareServices from './components/HardwareServices';

import ExperienceSection from './components/ExperienceSection';
import RoboticNav from './components/RoboticNav';
import OrisaHero from './components/AICoreHero';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import TransformersIntro from './components/TransformersIntro';
import CustomCursor from './components/CustomCursor';
import HireMeModal from './components/HireMeModal';
import './App.css';

// Root application component

const SectionReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 100, scale: 0.95, filter: 'blur(15px)' }}
    whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
    viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
    transition={{ 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1], // Custom cinematic cubic-bezier
      opacity: { duration: 0.8 },
      filter: { duration: 1 }
    }}
  >
    {children}
  </motion.div>
);

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(90deg, var(--primary), var(--accent))',
        transformOrigin: '0%',
        scaleX,
        zIndex: 2000
      }}
    />
  );
};


const App = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  return (
    <div className="App" style={{ background: '#000' }}>
      <AnimatePresence>
        {showIntro && <TransformersIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className="noise-overlay" />
      <CustomCursor />
      <main
        key="main-content"
        style={{ opacity: showIntro ? 0 : 1 }}
      >
        <ScrollProgressBar />
        <AmbientAurora />
        <RoboticNav onHireClick={() => setIsHireModalOpen(true)} />


        <OrisaHero
          onProjectSelect={setSelectedProject}
          onHoverChange={setIsHeroHovered}
        />

        <SectionReveal>
          <HardwareServices />
        </SectionReveal>

        <SectionReveal>
          <ExperienceSection />
        </SectionReveal>

        <SectionReveal>
          <Testimonials />
        </SectionReveal>

        <StackedProjects />

        <SectionReveal>
          <ContactSection />
        </SectionReveal>

        <HireMeModal isOpen={isHireModalOpen} onClose={() => setIsHireModalOpen(false)} />

        <Footer />
      </main>
    </div>
  );
};

export default App;
