import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaJava,
  FaGitAlt,
  FaGithub
} from 'react-icons/fa';
import { SiMysql, SiSpringboot } from 'react-icons/si';

function Skills({ language }) {
  const content = {
    pt: {
      title: 'Minhas Skills',
      items: [
        { nome: 'HTML', icon: <FaHtml5 />, percent: 90 },
        { nome: 'CSS', icon: <FaCss3Alt />, percent: 85 },
        { nome: 'JavaScript', icon: <FaJs />, percent: 80 },
        { nome: 'React', icon: <FaReact />, percent: 75 },
        { nome: 'PHP', icon: <FaPhp />, percent: 85 },
        { nome: 'MySQL', icon: <SiMysql />, percent: 80 },
        { nome: 'Java', icon: <FaJava />, percent: 78 },
        { nome: 'Spring Boot', icon: <SiSpringboot />, percent: 70 },
        { nome: 'Git', icon: <FaGitAlt />, percent: 75 },
        { nome: 'GitHub', icon: <FaGithub />, percent: 80 }
      ]
    },
    en: {
      title: 'My Skills',
      items: [
        { nome: 'HTML', icon: <FaHtml5 />, percent: 90 },
        { nome: 'CSS', icon: <FaCss3Alt />, percent: 85 },
        { nome: 'JavaScript', icon: <FaJs />, percent: 80 },
        { nome: 'React', icon: <FaReact />, percent: 75 },
        { nome: 'PHP', icon: <FaPhp />, percent: 85 },
        { nome: 'MySQL', icon: <SiMysql />, percent: 80 },
        { nome: 'Java', icon: <FaJava />, percent: 78 },
        { nome: 'Spring Boot', icon: <SiSpringboot />, percent: 70 },
        { nome: 'Git', icon: <FaGitAlt />, percent: 75 },
        { nome: 'GitHub', icon: <FaGithub />, percent: 80 }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="skills"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="skills-section"
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <div className="skills-grid">
        {t.items.map((skill, index) => (
          <motion.div className="skill-card" key={index} variants={fadeUp}>
            <div className="skill-top">
              <div className="skill-info">
                <span className="skill-icon">{skill.icon}</span>
                <div>
                  <h3>{skill.nome}</h3>
                </div>
              </div>
              <strong>{skill.percent}%</strong>
            </div>

            <div className="skill-bar">
              <motion.div
                className="skill-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percent}%` }}
                transition={{ duration: 1, delay: index * 0.08 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;