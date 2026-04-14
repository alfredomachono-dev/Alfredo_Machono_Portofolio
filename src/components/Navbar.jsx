function Navbar({ theme, toggleTheme, language, toggleLanguage }) {
  return (
    <nav>
      <h2>Alfredo Francisco Victor Machono</h2>

      <ul>
        <li><a href="#home">{language === 'pt' ? 'Home' : 'Home'}</a></li>
        <li><a href="#about">{language === 'pt' ? 'Sobre' : 'About'}</a></li>
        <li><a href="#projects">{language === 'pt' ? 'Projetos' : 'Projects'}</a></li>
        <li><a href="#skills">{language === 'pt' ? 'Skills' : 'Skills'}</a></li>
        <li><a href="#blog">{language === 'pt' ? 'Blog' : 'Blog'}</a></li>
        <li><a href="#contact">{language === 'pt' ? 'Contacto' : 'Contact'}</a></li>
      </ul>

      <div className="nav-actions">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
        </button>

        <button className="theme-toggle" onClick={toggleLanguage}>
          {language === 'pt' ? 'EN' : 'PT'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;