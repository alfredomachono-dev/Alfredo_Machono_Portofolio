import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Objective from './components/Objective';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Languages from './components/Languages';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import Loader from './components/Loader';

function App() {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('pt');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const glow = document.querySelector('.cursor-glow');

    function moveGlow(e) {
      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    }

    window.addEventListener('mousemove', moveGlow);
    return () => window.removeEventListener('mousemove', moveGlow);
  }, []);

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }

  function toggleLanguage() {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  }

  if (loading) {
    return <Loader />;
  }

  return (
  <div>
    <ParticlesBackground />
    <div className="cursor-glow"></div>

    <Navbar
      theme={theme}
      toggleTheme={toggleTheme}
      language={language}
      toggleLanguage={toggleLanguage}
    />

    <Hero language={language} />
    <About language={language} />
    <Objective language={language} />
    <Experience language={language} />
    <Projects language={language} />
    <Skills language={language} />
    <Certificates language={language} />
    <Languages language={language} />
    <Blog language={language} />
    <Contact language={language} />
    <Footer language={language} />
  </div>
);
}

export default App;