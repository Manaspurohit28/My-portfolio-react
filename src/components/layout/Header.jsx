// src/components/layout/Header.jsx
import ThemeToggle from '../ui/ThemeToggle';
import Hero from '../sections/Hero';

function Header({ theme, toggleTheme, setNotification }) {
  return (
    <header>
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <Hero setNotification={setNotification} />
    </header>
  );
}

export default Header;