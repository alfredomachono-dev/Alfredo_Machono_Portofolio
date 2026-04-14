import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';

function Objective({ language }) {
  const content = {
    pt: {
      title: 'Objetivo',
      items: [
        'Aplicar meus conhecimentos em desenvolvimento web e sistemas na criação de soluções eficientes.',
        'Crescer profissionalmente e adquirir experiência prática em ambientes reais de trabalho.',
        'Aprofundar minhas competências em tecnologias modernas como React, APIs e bases de dados.',
        'Contribuir em projetos inovadores que gerem impacto positivo e valor para a sociedade.'
      ]
    },
    en: {
      title: 'Objective',
      items: [
        'Apply my knowledge in web development and systems to build efficient solutions.',
        'Grow professionally and gain real-world experience in development environments.',
        'Improve my skills in modern technologies such as React, APIs, and databases.',
        'Contribute to innovative projects that create positive impact and value.'
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="objective"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="objective-section"
    >
      <h2>{t.title}</h2>

      <ul className="objective-list">
        {t.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </motion.section>
  );
}

export default Objective;