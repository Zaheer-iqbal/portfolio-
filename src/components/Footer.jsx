import React from 'react';
import useMobile from '../hooks/useMobile';

const Footer = () => {
  const isMobile = useMobile(1024);
  return (
    <footer style={{ 
      backgroundColor: '#020617', 
      marginTop: isMobile ? '0' : '8rem',
      padding: '2rem 5vw', 
      borderTop: '1px solid rgba(255, 255, 255, 0.03)',
      color: 'rgba(255, 255, 255, 0.3)',
      fontFamily: 'Inter, sans-serif',
      textAlign: 'center',
      fontSize: '0.85rem'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: isMobile ? '1rem' : '2rem' 
      }}>
        <span style={{ fontSize: isMobile ? '0.75rem' : '0.85rem' }}>&copy; {new Date().getFullYear()} ZAHEER_IQBAL. ALL_RIGHTS_RESERVED</span>
        {!isMobile && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.1)' }} />}
        <span style={{ letterSpacing: '0.1rem', fontSize: isMobile ? '0.7rem' : '0.85rem' }}>NEURAL_PORTFOLIO_V2.1.0</span>
      </div>
    </footer>
  );
};

export default Footer;
