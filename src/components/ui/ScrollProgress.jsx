// src/components/ui/ScrollProgress.jsx
import useScrollProgress from '../../hooks/useScrollProgress';

function ScrollProgress() {
  const scrollPercent = useScrollProgress();

  return (
    <>
      {/* Gold progress bar along top edge */}
      <div
        id="scroll-progress"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${scrollPercent}%`,
          height: '4px',
          background: 'linear-gradient(90deg, #ffd700, #ffed4a)',
          zIndex: 1000,
          transition: 'width 0.1s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Bunny that rides the progress bar */}
      <img
        id="scroll-bunny"
        src="/images/hello_bunny.gif"
        alt="scroll bunny"
        style={{
          position: 'fixed',
          top: '-10px',
          left: `calc(${scrollPercent}% - 20px)`,
          height: '40px',
          zIndex: 1001,
          pointerEvents: 'none',
          transition: 'left 0.1s ease',
        }}
      />
    </>
  );
}

export default ScrollProgress;