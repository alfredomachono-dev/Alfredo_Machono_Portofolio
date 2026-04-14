import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';
import { FaDownload, FaLaptopCode, FaLightbulb } from 'react-icons/fa';
import { SiHuawei, SiHtml5 } from 'react-icons/si';
import { FaPython } from 'react-icons/fa';

function Certificates({ language }) {
  const content = {
    pt: {
      title: 'Certificações & Participações',
      download: 'Baixar',
      items: [
        {
          nome: 'HCIA-Datacom Huawei',
          ano: '2024',
          file: '/certificates/huawei.pdf',
          icon: <SiHuawei />
        },
        {
          nome: 'Fundamentos de Python e IA',
          ano: '2025',
          file: '/certificates/python.pdf',
          icon: <FaPython />
        },
        {
          nome: 'Desenvolvimento Web',
          ano: '2025',
          file: '/certificates/web.pdf',
          icon: <SiHtml5 />
        },
        {
          nome: 'Coding Sprint Mozdevs',
          ano: '2026',
          file: '/certificates/mozdevs.pdf',
          icon: <FaLaptopCode />
        },
        {
          nome: 'Workshop Mentalidade Empreendedora',
          ano: '2026',
          file: '/certificates/workshop.pdf',
          icon: <FaLightbulb />
        }
      ]
    },
    en: {
      title: 'Certificates & Participation',
      download: 'Download',
      items: [
        {
          nome: 'HCIA-Datacom Huawei',
          ano: '2024',
          file: '/certificates/huawei.pdf',
          icon: <SiHuawei />
        },
        {
          nome: 'Python and AI Fundamentals',
          ano: '2025',
          file: '/certificates/python.pdf',
          icon: <FaPython />
        },
        {
          nome: 'Web Development',
          ano: '2025',
          file: '/certificates/web.pdf',
          icon: <SiHtml5 />
        },
        {
          nome: 'Coding Sprint Mozdevs',
          ano: '2026',
          file: '/certificates/mozdevs.pdf',
          icon: <FaLaptopCode />
        },
        {
          nome: 'Entrepreneurship Workshop',
          ano: '2026',
          file: '/certificates/workshop.pdf',
          icon: <FaLightbulb />
        }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="certificates"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="certificates-section"
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <div className="certificates-grid">
        {t.items.map((item, index) => (
          <motion.div className="certificate-card" key={index} variants={fadeUp}>
            
            <div className="cert-top">
              <span className="cert-icon">{item.icon}</span>
              <span className="cert-year">{item.ano}</span>
            </div>

            <h3>{item.nome}</h3>

            <a href={item.file} download className="cert-btn">
              <FaDownload /> {t.download}
            </a>

          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Certificates;