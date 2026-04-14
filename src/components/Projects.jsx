import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';

function Projects({ language }) {
  const content = {
    pt: {
      title: 'Projetos',
      tech: 'Tecnologias:',
      view: 'Ver Projeto',
      code: 'Código',
      projects: [
        {
          nome: 'Sistema de Formulários Online',
          descricao: 'Sistema web inspirado no Google Forms com autenticação e respostas.',
          tecnologias: 'PHP, MySQL, HTML, CSS, JavaScript'
        },
        {
          nome: 'Cifrador Universal',
          descricao: 'Aplicação Java com César, Vigenère e Hill.',
          tecnologias: 'Java, Swing, POO'
        },
        {
          nome: 'Sistema de Notificação',
          descricao: 'API REST com Spring Boot.',
          tecnologias: 'Java, Spring Boot, MySQL'
        },
        {
          nome: 'Sistema de Gestão de Notas',
          descricao: 'Sistema para controlo de notas académicas.',
          tecnologias: 'PHP, MySQL, HTML, CSS'
        }
      ]
    },
    en: {
      title: 'Projects',
      tech: 'Technologies:',
      view: 'View Project',
      code: 'Code',
      projects: [
        {
          nome: 'Online Forms System',
          descricao: 'Web system inspired by Google Forms with authentication and responses.',
          tecnologias: 'PHP, MySQL, HTML, CSS, JavaScript'
        },
        {
          nome: 'Universal Cipher',
          descricao: 'Java application with Caesar, Vigenère and Hill ciphers.',
          tecnologias: 'Java, Swing, OOP'
        },
        {
          nome: 'Notification System',
          descricao: 'REST API built with Spring Boot.',
          tecnologias: 'Java, Spring Boot, MySQL'
        },
        {
          nome: 'Grades Management System',
          descricao: 'System for academic grade control.',
          tecnologias: 'PHP, MySQL, HTML, CSS'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="projects"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      {t.projects.map((proj, index) => (
        <motion.div className="project-card" key={index} variants={fadeUp}>
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>
          <p><strong>{t.tech}</strong> {proj.tecnologias}</p>

          <div className="project-links">
            <a href="#">{t.view}</a>
            <a href="#">{t.code}</a>
          </div>
        </motion.div>
      ))}
    </motion.section>
  );
}

export default Projects;