// Mobile navigation
const navButton = document.querySelector('.menu');
const nav = document.getElementById('primary-navigation');
function setNav(open) {
  nav.classList.toggle('show', open);
  navButton.setAttribute('aria-expanded', String(open));
  navButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navButton.textContent = open ? '×' : '☰';
}
navButton?.addEventListener('click', () => setNav(!nav.classList.contains('show')));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)));

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
