import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';

function About({ language }) {
  const content = {
    pt: {
      title: 'Sobre Mim',
      text: 'Sou Alfredo Machono, estudante de Engenharia de Software com forte interesse em desenvolvimento web e bases de dados. Possuo conhecimentos em PHP, MySQL, HTML, CSS e Java, com experiência na criação de sistemas funcionais e resolução de problemas técnicos. Busco oportunidades para aplicar e expandir minhas competências.'
    },
    en: {
      title: 'About Me',
      text: 'I am Alfredo Machono, a Software Engineering student with strong interest in web development and databases. I have knowledge in PHP, MySQL, HTML, CSS and Java, with experience in building functional systems and solving technical problems. I am looking for opportunities to apply and grow my skills.'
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