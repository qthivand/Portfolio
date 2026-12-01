// _base.js — ajoute la classe "is-scrolled" sur <html> quand on descend,
// pour que les thèmes puissent styler la navbar sans se battre avec
// les styles inline posés par script.js.

const root = document.documentElement;

function update() {
  root.classList.toggle('is-scrolled', window.scrollY > 100);
}

window.addEventListener('scroll', update, { passive: true });
update();
