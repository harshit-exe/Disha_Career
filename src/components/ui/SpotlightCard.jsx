"use client";

import { useRef } from 'react';
import './SpotlightCard.css';

const SpotlightCard = ({ 
  children, 
  className = '', 
  spotlightColor = 'rgba(180, 130, 255, 0.7)', // #B482FF with 70% opacity for better visibility
  darkTheme = false,
  variant = 'default'
}) => {
  const divRef = useRef(null);

  const handleMouseMove = e => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
    divRef.current.style.setProperty('--spotlight-color', spotlightColor);
  };

  // All variants now use the same #B482FF color with enhanced visibility
  const unifiedSpotlightColor = 'rgba(180, 130, 255, 0.7)'; // #B482FF with higher opacity
  const themeClass = darkTheme ? 'dark-theme' : '';

  return (
    <div 
      ref={divRef} 
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        handleMouseMove(e);
        if (divRef.current) {
          divRef.current.style.setProperty('--spotlight-color', unifiedSpotlightColor);
        }
      }}
      className={`card-spotlight ${themeClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
