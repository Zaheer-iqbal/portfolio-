import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import introVideo from '../assets/inro.mp4';

const TransformersIntro = ({ onComplete }) => {
  const videoRef = useRef(null);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      // Start from last 5 seconds
      videoRef.current.currentTime = Math.max(0, duration - 5);
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented:", error);
      });
    }
  };

  useEffect(() => {
    // Fallback timer for 6 seconds (5s play + 1s buffer)
    const fallbackTimer = setTimeout(() => {
      onComplete();
    }, 6000);

    return () => clearTimeout(fallbackTimer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        zIndex: 10000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={onComplete}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
      >
        <source src={introVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional: Subtle Overlay to match site aesthetic */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none'
      }} />
    </motion.div>
  );
};

export default TransformersIntro;
