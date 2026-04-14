import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../utils/animations';

function Blog({ language }) {
  const content = {
    pt: {
      title: 'Blog',
      posts: [
        {
          titulo: 'React e Portfólios',
          resumo: 'Como React ajuda a criar portfólios modernos, reutilizáveis e com melhor experiência visual.',
          data: '2026'
        },
        {
          titulo: 'PHP e MySQL',
          resumo: 'Uma combinação sólida para criar sistemas web dinâmicos com autenticação, formulários e base de dados.',
          data: '2026'
        },
        {
          titulo: 'Java e POO',
          resumo: 'A importância da programação orientada a objetos no desenvolvimento de aplicações estruturadas e reutilizáveis.',
          data: '2026'
        }
      ]
    },
    en: {
      title: 'Blog',
      posts: [
        {
          titulo: 'React and Portfolios',
          resumo: 'How React helps create modern, reusable portfolios with a better visual experience.',
          data: '2026'
        },
        {
          titulo: 'PHP and MySQL',
          resumo: 'A solid combination for building dynamic web systems with authentication, forms, and databases.',
          data: '2026'
        },
        {
          titulo: 'Java and OOP',
          resumo: 'The importance of object-oriented programming in building structured and reusable applications.',
          data: '2026'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <motion.section
      id="blog"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 variants={fadeUp}>{t.title}</motion.h2>

      <div className="blog-grid">
        {t.posts.map((post, index) => (
          <motion.article className="blog-card" key={index} variants={fadeUp}>
            <span className="blog-date">{post.data}</span>
            <h3>{post.titulo}</h3>
            <p>{post.resumo}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default Blog;