// src/components/ui/SectionWrapper.jsx
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

function SectionWrapper({ children, className = '', style = {}, id }) {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <div
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default SectionWrapper;