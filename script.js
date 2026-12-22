const languageToggle = document.querySelector('.language-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

function setLanguage(chinese) {
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-copy-en]').forEach((node) => { node.hidden = chinese; });
  document.querySelectorAll('[data-copy-zh]').forEach((node) => { node.hidden = !chinese; });
  languageToggle.setAttribute('aria-pressed', String(chinese));
  languageToggle.setAttribute('aria-label', chinese ? 'Switch language to English' : '切换到中文');
}

languageToggle.addEventListener('click', () => {
  setLanguage(languageToggle.getAttribute('aria-pressed') !== 'true');
});

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  mobileMenu.hidden = isOpen;
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('has-motion');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}
