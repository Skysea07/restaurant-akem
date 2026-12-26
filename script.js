// 1. Sélection des éléments dans la page (DOM)
const burgerBtn = document.querySelector('.burger-menu');
const navMenu = document.querySelector('.nav-bar-nav');
const navLinks = document.querySelectorAll('.nav-bar-link');

// 2. Fonction unique pour gérer l'ouverture et la fermeture
function setMenuState(isOpen) {
  burgerBtn.classList.toggle('is-open', isOpen);
  navMenu.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('no-scroll', isOpen);

  // Accessibilité : informe l'état actuel
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
  burgerBtn.setAttribute(
    'aria-label',
    isOpen ? 'Fermer le menu' : 'Ouvrir le menu'
  );
}

// 3. Clic sur le bouton hamburger : on inverse l'état
burgerBtn.addEventListener('click', () => {
  const isCurrentlyOpen = navMenu.classList.contains('is-open');
  setMenuState(!isCurrentlyOpen);
});

// 4. Fermeture automatique après le clic sur un lien (#essence, etc.)
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setMenuState(false);
  });
});

// 5. Fermeture avec la touche Échap
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
    setMenuState(false);
  }
});

// 6. Réinitialisation si on repasse au-dessus de 768px (ex: rotation tablette)
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && navMenu.classList.contains('is-open')) {
    setMenuState(false);
  }
});