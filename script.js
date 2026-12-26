const burgerBtn = document.querySelector('.burger-menu');
const navMenu = document.querySelector('.nav-bar-nav');
const navLinks = document.querySelectorAll('.nav-bar-link');

if (burgerBtn && navMenu) {
  function setMenuState(isOpen) {
    burgerBtn.classList.toggle('is-open', isOpen);
    navMenu.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    burgerBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  burgerBtn.addEventListener('click', () => {
    setMenuState(!navMenu.classList.contains('is-open'));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      setMenuState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setMenuState(false);
      burgerBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}