import { motion } from 'framer-motion';
import foto from '../assets/foto.png';

function Hero({ language }) {
  const content = {
    pt: {
      title: 'Olá, eu sou Alfredo Machono',
      text: 'Desenvolvedor em formação, com foco em desenvolvimento web, bases de dados e construção de sistemas modernos.',
      projects: 'Ver Projetos',
      contact: 'Contacto',
      cv: 'Baixar CV'
    },
    en: {
      title: 'Hello, I am Alfredo Machono',
      text: 'Developer in training, focused on web development, databases, and building modern systems.',
      projects: 'View Projects',
      contact: 'Contact',
      cv: 'Download CV'
    }
  };

  const t = content[language];

  return (
    <section id="home" className="hero-container">
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>{t.title}</h1>
        <p>{t.text}</p>

        <div className="hero-buttons">
          <a href="#projects">{t.projects}</a>
          <a href="#contact" className="secondary-btn">{t.contact}</a>
          <a href="/cv.pdf" download className="cv-btn">{t.cv}</a>
        </div>
      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 60, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img src={foto} alt="Alfredo Machono" />
      </motion.div>
    </section>
  );
}

export default Hero;