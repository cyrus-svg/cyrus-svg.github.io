const languageToggle=document.querySelector('.language-toggle');
const menuToggle=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('#mobile-menu');
function setLanguage(chinese){
  document.documentElement.lang=chinese?'zh-CN':'en';
  document.querySelectorAll('[data-en]').forEach(node=>{node.hidden=chinese});
  document.querySelectorAll('[data-zh]').forEach(node=>{node.hidden=!chinese});
  languageToggle.setAttribute('aria-pressed',String(chinese));
  languageToggle.setAttribute('aria-label',chinese?'Switch language to English':'切换到中文');
}
languageToggle.addEventListener('click',()=>setLanguage(languageToggle.getAttribute('aria-pressed')!=='true'));
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!open));menuToggle.setAttribute('aria-label',open?'Open menu':'Close menu');mobileMenu.hidden=open});
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mobileMenu.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open menu')}));
document.querySelector('#year').textContent=new Date().getFullYear();
