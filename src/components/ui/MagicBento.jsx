"use client";

import { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import './MagicBento.css';

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '132, 0, 255';
const MOBILE_BREAKPOINT = 768;

// Default card data - this will be overridden by props
const defaultCardData = [
  {
    color: '#060010',
    title: 'Analytics',
    description: 'Track user behavior',
    label: 'Insights',
    icon: null
  },
  {
    color: '#060010',
    title: 'Dashboard',
    description: 'Centralized data view',
    label: 'Overview',
    icon: null
  },
  {
    color: '#060010',
    title: 'Collaboration',
    description: 'Work together seamlessly',
    label: 'Teamwork',
    icon: null
  }
];

// Particle component for star effects
const Particle = ({ x, y, delay }) => {
  const particleRef = useRef(null);
  
  useEffect(() => {
    if (particleRef.current) {
      gsap.set(particleRef.current, {
        x: x,
        y: y,
        opacity: 0,
        scale: 0
      });
      
      gsap.to(particleRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        delay: delay,
        ease: "power2.out"
      });
      
      gsap.to(particleRef.current, {
        opacity: 0,
        scale: 0,
        duration: 0.5,
        delay: delay + 2,
        ease: "power2.in"
      });
    }
  }, [x, y, delay]);
  
  return <div ref={particleRef} className="star-particle" />;
};

// Update card glow properties
const updateCardGlowProperties = (element, mouseX, mouseY, intensity, radius) => {
  if (!element) return;
  
  const rect = element.getBoundingClientRect();
  const x = mouseX - rect.left;
  const y = mouseY - rect.top;
  
  element.style.setProperty('--glow-x', `${x}px`);
  element.style.setProperty('--glow-y', `${y}px`);
  element.style.setProperty('--glow-intensity', intensity);
  element.style.setProperty('--glow-radius', `${radius}px`);
};

// Global spotlight effect
const GlobalSpotlight = ({ 
  gridRef, 
  disableAnimations, 
  enabled, 
  spotlightRadius, 
  glowColor 
}) => {
  const spotlightRef = useRef(null);
  
  useEffect(() => {
    if (!enabled || disableAnimations || !gridRef.current) return;
    
    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.width = `${spotlightRadius * 2}px`;
    spotlight.style.height = `${spotlightRadius * 2}px`;
    spotlight.style.background = `radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.05) 40%, transparent 70%)`;
    spotlight.style.opacity = '0';
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;
    
    const handleMouseMove = (e) => {
      if (!spotlightRef.current) return;
      
      const cards = gridRef.current.querySelectorAll('.card');
      let minDistance = Infinity;
      const proximity = 150;
      const fadeDistance = 400;
      
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
        );
        
        minDistance = Math.min(minDistance, distance);
        
        const effectiveDistance = Math.max(distance - 50, 0);
        let glowIntensity = 0;
        
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }
        
        updateCardGlowProperties(card, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });
      
      gsap.to(spotlightRef.current, {
        left: e.clientX - spotlightRadius,
        top: e.clientY - spotlightRadius,
        duration: 0.1,
        ease: 'power2.out'
      });
      
      const targetOpacity = 
        minDistance <= proximity 
          ? 0.8 
          : minDistance <= fadeDistance 
          ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 
          : 0;
      
      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: 0.3,
        ease: 'power2.out'
      });
    };
    
    const handleMouseLeave = () => {
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (spotlightRef.current?.parentNode) {
        spotlightRef.current.parentNode.removeChild(spotlightRef.current);
      }
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);
  
  return null;
};

// Bento card grid component
const BentoCardGrid = ({ children, gridRef }) => (
  <div className="card-grid" ref={gridRef}>
    {children}
  </div>
);

// Mobile detection hook
const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  return isMobile;
};

// Main MagicBento component
const MagicBento = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true,
  cardData = defaultCardData,
  onCardClick = null
}) => {
  const gridRef = useRef(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;
  
  return (
    <>
      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisableAnimations}
          enabled={enableSpotlight}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}
      
      <div className="bento-section">
        <BentoCardGrid gridRef={gridRef}>
          {cardData.map((card, index) => {
            const baseClassName = `card ${textAutoHide ? 'card--text-autohide' : ''} ${enableBorderGlow ? 'card--border-glow' : ''} ${clickEffect ? 'card--click-effect' : ''} ${enableMagnetism ? 'card--magnetic' : ''}`;
            const cardProps = {
              className: baseClassName,
              style: {
                backgroundColor: card.color,
                '--glow-color': glowColor
              },
              onClick: () => onCardClick && onCardClick(card, index)
            };
            
            if (enableStars) {
              return (
                <div
                  key={index}
                  {...cardProps}
                  className={`${cardProps.className} particle-container`}
                >
                  {/* Star particles */}
                  {Array.from({ length: Math.min(particleCount, 8) }).map((_, particleIndex) => (
                    <Particle
                      key={particleIndex}
                      x={Math.random() * 100}
                      y={Math.random() * 100}
                      delay={particleIndex * 0.1}
                    />
                  ))}
                  
                  <div className="card__header">
                    {card.icon && (
                      <div className="card__icon">
                        {card.icon}
                      </div>
                    )}
                    <div className="card__label">{card.label}</div>
                  </div>
                  <div className="card__content">
                    <h2 className="card__title">{card.title}</h2>
                    <p className="card__description">{card.description}</p>
                  </div>
                </div>
              );
            }
            
            return (
              <div
                key={index}
                {...cardProps}
                ref={el => {
                  if (!el) return;
                  
                  const handleMouseMove = e => {
                    if (shouldDisableAnimations) return;
                    
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    if (enableTilt) {
                      const rotateX = ((y - centerY) / centerY) * -10;
                      const rotateY = ((x - centerX) / centerX) * 10;
                      gsap.to(el, {
                        rotateX,
                        rotateY,
                        duration: 0.1,
                        ease: 'power2.out',
                        transformPerspective: 1000
                      });
                    }
                    
                    if (enableMagnetism) {
                      const magnetX = (x - centerX) * 0.05;
                      const magnetY = (y - centerY) * 0.05;
                      gsap.to(el, {
                        x: magnetX,
                        y: magnetY,
                        duration: 0.3,
                        ease: 'power2.out'
                      });
                    }
                  };
                  
                  const handleMouseLeave = () => {
                    if (shouldDisableAnimations) return;
                    
                    gsap.to(el, {
                      rotateX: 0,
                      rotateY: 0,
                      x: 0,
                      y: 0,
                      duration: 0.3,
                      ease: 'power2.out'
                    });
                  };
                  
                  el.addEventListener('mousemove', handleMouseMove);
                  el.addEventListener('mouseleave', handleMouseLeave);
                  
                  return () => {
                    el.removeEventListener('mousemove', handleMouseMove);
                    el.removeEventListener('mouseleave', handleMouseLeave);
                  };
                }}
              >
                <div className="card__header">
                  {card.icon && (
                    <div className="card__icon">
                      {card.icon}
                    </div>
                  )}
                  <div className="card__label">{card.label}</div>
                </div>
                <div className="card__content">
                  <h2 className="card__title">{card.title}</h2>
                  <p className="card__description">{card.description}</p>
                </div>
              </div>
            );
          })}
        </BentoCardGrid>
      </div>
    </>
  );
};

export default MagicBento;
