function Footer({ language }) {
  return (
    <footer>
      <p>
        {language === 'pt'
          ? '© 2026 Alfredo Machono. Todos os direitos reservados.'
          : '© 2026 Alfredo Machono. All rights reserved.'}
      </p>
    </footer>
  );
}

export default Footer;