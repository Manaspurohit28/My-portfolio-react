// src/App.jsx
import { useState } from 'react';

import useTheme from './hooks/useTheme.js';

import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import Notification from './components/ui/Notification.jsx';

import Resume      from './components/sections/Resume.jsx';
import About       from './components/sections/About.jsx';
import Portfolio   from './components/sections/Portfolio.jsx';
import Certificates from './components/sections/Certificates.jsx';
import Skills      from './components/sections/Skills.jsx';
import Contact     from './components/sections/Contact.jsx';

import './styles/global.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const [notification, setNotification] = useState('');

  return (
    <>
      {/* Fixed overlays — always on top, outside normal flow */}
      <ScrollProgress />
      <Notification message={notification} onDone={() => setNotification('')} />

      {/* Hero + ThemeToggle */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        setNotification={setNotification}
      />

      {/* All page sections */}
      <main className="main-content">
        <Resume />
        <About />
        <Portfolio   setNotification={setNotification} />
        <Certificates />
        <Skills />
        <Contact     setNotification={setNotification} />
      </main>

      <Footer />
    </>
  );
}

export default App;