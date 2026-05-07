import { useEffect, useRef } from 'react';

/**
 * A custom hook for high-performance mouse parallax.
 * Updates the ref's transform style directly to bypass React re-renders.
 * @param {number} strength - The intensity of the movement.
 */
export const useParallax = (strength = 20) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized offset (-0.5 to 0.5)
      const xOffset = (clientX / innerWidth) - 0.5;
      const yOffset = (clientY / innerHeight) - 0.5;

      // Calculate translation
      const xTranslate = xOffset * strength;
      const yTranslate = yOffset * strength;

      // Apply transform with requestAnimationFrame for performance
      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate3d(${xTranslate}px, ${yTranslate}px, 0)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [strength]);

  return ref;
};

/**
 * A hook for 3D tilt effect on elements.
 */
export const use3DTilt = (strength = 10) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const xRotate = ((clientY - centerY) / centerY) * -strength;
      const yRotate = ((clientX - centerX) / centerX) * strength;

      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg)`;
        }
      });
    };

    const handleMouseLeave = () => {
      if (ref.current) {
        ref.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
      }
    };

    const element = ref.current;
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
};
