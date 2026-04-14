import { motion } from 'framer-motion';

function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <h2>Sobre Mim</h2>
      <p>
        Sou Alfredo Machono, estudante de Engenharia Informática. Tenho interesse
        em criar aplicações web, sistemas orientados a objetos e soluções com base
        de dados. Ao longo da minha formação, venho desenvolvendo projetos práticos
        com HTML, CSS, JavaScript, React, PHP, MySQL, Java e Spring Boot.
      </p>
    </motion.section>
  );
}

export default About;