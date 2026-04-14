import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';
import { FaBriefcase } from 'react-icons/fa';

function Experience({ language }) {
  const content = {
    pt: {
      title: 'Experiência Profissional',
      items: [
        {
          cargo: 'Desenvolvedor de TI e Suporte Técnico',
          local: 'Organização para Fortalecimento do Capital Humano',
          descricao: 'Atuação em suporte técnico e apoio ao desenvolvimento de soluções tecnológicas.'
        },
        {
          cargo: 'Estagiário em Suporte Técnico',
          local: 'Universidade Joaquim Chissano',
          descricao: 'Manutenção de equipamentos informáticos e suporte técnico.'
        }
      ]
    },
    en: {
      title: 'Professional Experience',
      items: [
        {
          cargo: 'IT Developer and Technical Support',
          local: 'Organization for Human Capital Development',
          descricao: 'Worked in technical support and assistance in technology solutions.'
        },
        {
          cargo: 'Technical Support Intern',
          local: 'Joaquim Chissano University',
          descricao: 'Computer maintenance and technical support.'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="experience"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="experience-section"
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <div className="timeline">
        {t.items.map((item, index) => (
          <motion.div className="timeline-item" key={index} variants={fadeUp}>
            <div className="timeline-icon">
              <FaBriefcase />
            </div>

            <div className="timeline-content">
              <h3>{item.cargo}</h3>
              <h4>{item.local}</h4>
              <p>{item.descricao}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Experience;