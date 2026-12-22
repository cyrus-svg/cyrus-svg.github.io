const languageToggle = document.querySelector('.language-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

function setMenu(open) {
  const chinese = document.documentElement.lang === 'zh-CN';
  mobileMenu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', chinese
    ? (open ? '关闭菜单' : '打开菜单')
    : (open ? 'Close menu' : 'Open menu'));
}

function setLanguage(chinese) {
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-en]').forEach(node => { node.hidden = chinese });
  document.querySelectorAll('[data-zh]').forEach(node => { node.hidden = !chinese });
  languageToggle.setAttribute('aria-pressed', String(chinese));
  languageToggle.setAttribute('aria-label', chinese ? '切换到英文' : 'Switch to Chinese');
  document.querySelector('.site-header nav').setAttribute('aria-label', chinese ? '主导航' : 'Primary navigation');
  mobileMenu.setAttribute('aria-label', chinese ? '移动端导航' : 'Mobile navigation');
  document.querySelector('.hero-links').setAttribute('aria-label', chinese ? '精选链接' : 'Selected links');
  setMenu(!mobileMenu.hidden);
}

function readLanguage() {
  setLanguage(new URLSearchParams(location.search).get('lang') === 'zh');
}

readLanguage();
window.addEventListener('popstate', readLanguage);
languageToggle.addEventListener('click', () => {
  const chinese = document.documentElement.lang !== 'zh-CN';
  setLanguage(chinese);
  const url = new URL(location.href);
  if (chinese) url.searchParams.set('lang', 'zh');
  else url.searchParams.delete('lang');
  // Browsers restrict history changes when previewing a local file.
  if (url.protocol !== 'file:') history.replaceState(history.state, '', url);
});
menuToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.querySelector('#year').textContent = new Date().getFullYear();
