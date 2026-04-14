import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';
import {
  FaEnvelope,
  FaGithub,
  FaPhone,
  FaWhatsapp,
  FaInstagram,
  FaLinkedin
} from 'react-icons/fa';

function Contact({ language }) {
  const content = {
    pt: {
      title: 'Contacto'
    },
    en: {
      title: 'Contact'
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
      className="contact-section"
    >
      <h2>{t.title}</h2>

      <div className="contact-grid">

        <a href="mailto:alfredomachono@gmail.com" className="contact-card">
          <FaEnvelope />
          <span>Email</span>
        </a>

        <a href="https://github.com/alfredomachono-dev" target="_blank" className="contact-card">
          <FaGithub />
          <span>GitHub</span>
        </a>

        <a href="tel:+258840000000" className="contact-card">
          <FaPhone />
          <span>Telefone</span>
        </a>

        <a href="https://wa.me/258847056097" target="_blank" className="contact-card">
          <FaWhatsapp />
          <span>WhatsApp</span>
        </a>

        <a href="https://instagram.com/alfredo.machono" target="_blank" className="contact-card">
          <FaInstagram />
          <span>Instagram</span>
        </a>

        <a href="https://linkedin.com/in/alfredo-machono-878a09393" target="_blank" className="contact-card">
          <FaLinkedin />
          <span>LinkedIn</span>
        </a>

      </div>
    </motion.section>
  );
}

export default Contact;