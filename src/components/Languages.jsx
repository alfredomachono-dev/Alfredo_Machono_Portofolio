import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';

function Languages({ language }) {
  const content = {
    pt: {
      title: 'Idiomas',
      items: [
        { nome: 'Português', nivel: 'Nativo', percent: 100 },
        { nome: 'Inglês', nivel: 'Técnico', percent: 70 },
        { nome: 'Eyao', nivel: 'Intermediário', percent: 60 },
        { nome: 'Elomwe', nivel: 'Intermediário', percent: 60 }
      ]
    },
    en: {
      title: 'Languages',
      items: [
        { nome: 'Portuguese', nivel: 'Native', percent: 100 },
        { nome: 'English', nivel: 'Technical', percent: 70 },
        { nome: 'Eyao', nivel: 'Intermediate', percent: 60 },
        { nome: 'Elomwe', nivel: 'Intermediate', percent: 60 }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="languages"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="languages-section"
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <div className="languages-list">
        {t.items.map((item, index) => (
          <motion.div className="language-card" key={index} variants={fadeUp}>
            <div className="language-top">
              <div>
                <h3>{item.nome}</h3>
                <span>{item.nivel}</span>
              </div>
              <strong>{item.percent}%</strong>
            </div>

            <div className="language-bar">
              <motion.div
                className="language-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${item.percent}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Languages;