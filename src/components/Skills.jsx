import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, zoomIn } from '../utils/animations';

function Skills({ language }) {
  const content = {
    pt: {
      title: 'Minhas Skills'
    },
    en: {
      title: 'My Skills'
    }
  };

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React',
    'PHP', 'MySQL', 'Java', 'Spring Boot',
    'Git', 'GitHub'
  ];

  const t = content[language];

  return (
    <motion.section
      id="skills"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <ul>
        {skills.map((skill, index) => (
          <motion.li key={index} variants={zoomIn}>
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}

export default Skills;