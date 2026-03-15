// src/components/sections/Hero.jsx
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';

function HeroParticles() {
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    function createParticle() {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 10px;
        height: 10px;
        background: rgba(255, 215, 0, 0.3);
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: 100%;
        animation: float 6s linear infinite;
      `;
      hero.appendChild(particle);
      setTimeout(() => particle.remove(), 6000);
    }

    const interval = setInterval(createParticle, 800);
    return () => clearInterval(interval);
  }, []);

  return null;
}

function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        'Software Developer',
        'Traveller',
        'Adaptive',
        'Visionary',
        'Limitless',
        'Introspective',
        'Logical',
        'Focused',
        'Adventurous',
        'Independent',
        'Curious',
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero">

      <HeroParticles />

      {/* ✅ Fix — icon is INSIDE the <a> tag, on its own line below the text */}
      <a href="#resume" className="scroll-indicator">
        Scroll to explore
        <i className="fas fa-chevron-down" />
      </a>

      <div className="hero-content">
        <div className="hero-badge">Software Developer</div>
        <h1 className="hero-title">MANAS PUROHIT</h1>
        <h2>
          <span ref={typedRef} className="hero-subtitle" />
        </h2>
      </div>

      <div className="hero-figure">
        <img src="/images/generated-image-t.png" alt="Manas Cartoon" />
      </div>

    </section>
  );
}

export default Hero;