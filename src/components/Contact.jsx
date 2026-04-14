import { motion } from 'framer-motion';

function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <h2>Contacto</h2>
      <p>
        Email: <a href="mailto:alfredomachono@example.com">alfredomachono@example.com</a>
      </p>
      <p>
        GitHub: <a href="https://github.com/alfredomachono" target="_blank" rel="noreferrer">github.com/alfredomachono</a>
      </p>
      <p>
        Telefone: <a href="tel:+258840000000">+258 84 000 0000</a>
      </p>
    </motion.section>
  );
}

export default Contact;