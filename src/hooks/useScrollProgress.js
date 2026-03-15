// src/hooks/useScrollProgress.js
import { useState, useEffect } from 'react';

function useScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.scrollHeight - window.innerHeight;

      // Avoid division by zero on short pages
      const percent = docHeight > 0
        ? Math.min((scrollTop / docHeight) * 100, 100)
        : 0;

      setScrollPercent(percent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Run once on mount to set initial value
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return scrollPercent;
}

export default useScrollProgress;