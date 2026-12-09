// Menú móvil
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
}));

// Modo claro / oscuro
const themeBtn = document.querySelector('.theme-btn');
const syncThemeBtn = () => {
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  const label = light ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
};
syncThemeBtn();
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('tema', next); } catch (e) {}
  syncThemeBtn();
});

// Año del pie de página
document.getElementById('year').textContent = new Date().getFullYear();

// Animación suave al hacer scroll
const items = document.querySelectorAll('.section, .stat, .project, .cert, .skill-card, .tl-item');
if ('IntersectionObserver' in window) {
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  items.forEach(el => io.observe(el));
}
