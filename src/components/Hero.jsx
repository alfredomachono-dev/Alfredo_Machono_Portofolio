import { motion } from 'framer-motion';
import foto from '../assets/foto.png';

function Hero() {
  return (
    <section id="home" className="hero-container">
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Olá, eu sou Alfredo Machono</h1>
        <p>
          Desenvolvedor em formação, com foco em desenvolvimento web,
          bases de dados e construção de sistemas modernos.
        </p>

        <div className="hero-buttons">
          <a href="#projects">Ver Projetos</a>
          <a href="#contact" className="secondary-btn">Contacto</a>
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
      <div className="hero-buttons">
  <a href="#projects">Ver Projetos</a>
  <a href="#contact" className="secondary-btn">Contacto</a>

  <a href="/cv..pdf" download className="cv-btn">
    Baixar CV
  </a>
</div>
    </section>
  );
}

export default Hero;