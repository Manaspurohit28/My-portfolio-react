// src/components/ui/ThemeToggle.jsx
function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      id="theme-toggle"
      className="theme-toggle-btn"
      title="Toggle Theme"
      onClick={toggleTheme}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;