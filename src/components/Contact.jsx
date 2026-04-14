import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';

function Contact({ language }) {
  const content = {
    pt: {
      title: 'Contacto',
      email: 'Email',
      github: 'GitHub',
      phone: 'Telefone'
    },
    en: {
      title: 'Contact',
      email: 'Email',
      github: 'GitHub',
      phone: 'Phone'
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="contact"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2>{t.title}</h2>
      <p>
        {t.email}: <a href="mailto:alfredomachono@gmail.com">alfredomachono@gmail.com</a>
      </p>
      <p>
        {t.github}: <a href="https://github.com/alfredomachono-dev" target="_blank" rel="noreferrer">github.com/alfredomachono-dev</a>
      </p>
      <p>
        {t.phone}: <a href="tel:+258840000000">+258 84 000 0000</a>
      </p>
    </motion.section>
  );
}

export default Contact;