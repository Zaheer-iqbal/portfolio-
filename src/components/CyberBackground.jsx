import React, { useEffect, useRef } from 'react';
import { useParallax } from '../hooks/useParallax';

const CyberBackground = () => {
  const canvasRef = useRef(null);
  const parallaxRef = useParallax(15); // Layer 1: Subtle grid
  const particlesRef = useParallax(30); // Layer 2: Deeper particles

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
      
    const particles = [];
    const particleCount = 15; // Reduced from 40
    const connectionDistance = 150;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3; // Slower velocity
        this.vy = (Math.random() - 0.5) * 0.3; // Slower velocity
        this.size = Math.random() * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.fillStyle = '#00D2FF';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.strokeStyle = `rgba(0, 210, 255, ${0.15 * (1 - distance / connectionDistance)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed-inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#050505]">
      {/* Layer 1: Deep Grid */}
      <div
        ref={parallaxRef}
        className="cyber-grid"
        style={{ opacity: 0.1, transformStyle: 'preserve-3d' }}
      />

      {/* Layer 2: Neural Linkage Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.6
        }}
      />

      {/* Atmospheric Glows */}
      <div style={{ position: 'absolute', filter: 'blur(150px)', borderRadius: '50%', backgroundColor: '#00D2FF', opacity: 0.05, width: '60%', height: '60%', top: '-20%', left: '-10%' }} />
      <div style={{ position: 'absolute', filter: 'blur(150px)', borderRadius: '50%', backgroundColor: '#FFFFFF', opacity: 0.03, width: '60%', height: '60%', bottom: '-20%', right: '-10%' }} />

      <div className="scanline" />
    </div>
  );
};

export default CyberBackground;
