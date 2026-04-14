import { motion } from 'framer-motion';

const projetos = [
  {
    nome: "Sistema de Formulários Online",
    descricao: "Sistema web inspirado no Google Forms com autenticação e respostas.",
    tecnologias: "PHP, MySQL, HTML, CSS, JavaScript",
    linkProjeto: "#",
    linkCodigo: "#"
  },
  {
    nome: "Cifrador Universal",
    descricao: "Aplicação Java com César, Vigenère e Hill.",
    tecnologias: "Java, Swing, POO",
    linkProjeto: "#",
    linkCodigo: "#"
  },
  {
    nome: "Sistema de Notificação",
    descricao: "API REST com Spring Boot.",
    tecnologias: "Java, Spring Boot, MySQL",
    linkProjeto: "#",
    linkCodigo: "#"
  },
  {
    nome: "Sistema de Gestão de Notas",
    descricao: "Sistema para controlo de notas académicas.",
    tecnologias: "PHP, MySQL, HTML, CSS",
    linkProjeto: "#",
    linkCodigo: "#"
  }
];

function Projects() {
  return (
    <section id="projects">
      <h2>Projetos</h2>

      {projetos.map((proj, index) => (
        <motion.div
          className="project-card"
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          viewport={{ once: true }}
        >
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>
          <p><strong>Tecnologias:</strong> {proj.tecnologias}</p>

          <div className="project-links">
            <a href={proj.linkProjeto}>Ver Projeto</a>
            <a href={proj.linkCodigo}>Código</a>
          </div>
        </motion.div>
      ))}
    </section>
  );
}

export default Projects;