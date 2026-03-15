// src/components/ui/Notification.jsx
import { useEffect, useState } from 'react';

function Notification({ message, onDone }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!message) return;

    // Slide in
    const showTimer = setTimeout(() => setVisible(true), 100);

    // Slide out after 3s, then tell parent to clear message
    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 300); // wait for slide-out transition
    }, 3000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [message]);

  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #ffd700, #ffed4a)',
        color: '#0a0a0a',
        padding: '15px 25px',
        borderRadius: '10px',
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        boxShadow: '0 10px 30px rgba(255, 215, 0, 0.3)',
        zIndex: 9999,
        transform: visible ? 'translateX(0)' : 'translateX(120%)',
        transition: 'transform 0.3s ease',
      }}
    >
      {message}
    </div>
  );
}

export default Notification;