// manual light/dark toggle: light by default, choice saved in localStorage
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') || 'light'; }
catch { root.dataset.theme = 'light'; }

addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme';

  const paint = () => {
    const dark = root.dataset.theme === 'dark';
    btn.textContent = dark ? 'light' : 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  btn.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    paint();
  };

  paint();
  nav.append(btn);
});