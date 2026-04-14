import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';

function About({ language }) {
  const content = {
    pt: {
      title: 'Sobre Mim',
      text: 'Sou Alfredo Machono, estudante de Engenharia Informática. Tenho interesse em criar aplicações web, sistemas orientados a objetos e soluções com base de dados. Ao longo da minha formação, venho desenvolvendo projetos práticos com HTML, CSS, JavaScript, React, PHP, MySQL, Java e Spring Boot.'
    },
    en: {
      title: 'About Me',
      text: 'I am Alfredo Machono, a Computer Engineering student. I am interested in building web applications, object-oriented systems, and database solutions. Throughout my academic journey, I have been developing practical projects with HTML, CSS, JavaScript, React, PHP, MySQL, Java, and Spring Boot.'
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="about"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2>{t.title}</h2>
      <p>{t.text}</p>
    </motion.section>
  );
}

export default About;