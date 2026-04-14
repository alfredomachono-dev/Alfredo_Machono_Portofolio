import { motion } from 'framer-motion';

function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React",
    "PHP", "MySQL", "Java", "Spring Boot",
    "Git", "GitHub"
  ];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <h2>Minhas Skills</h2>

      <ul>
        {skills.map((skill, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}

export default Skills;