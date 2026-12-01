// _kit.js — petits outils partagés par les JS des thèmes
// (canvas plein cadre, boucle d'animation, section visible, création d'éléments)

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => window.matchMedia('(pointer: fine)').matches;

export const SECTIONS = ['accueil', 'a-propos', 'competences', 'projets', 'parcours', 'contact'];

/** Crée un élément. el('div', 'cls', '<b>html</b>') */
export function el(tag, className = '', html = '') {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html) e.innerHTML = html;
  return e;
}

/**
 * Canvas qui remplit `host` (en position absolue), gère l'écran Retina et
 * le redimensionnement. onResize(w, h) est appelé à chaque changement de taille.
 */
export function makeCanvas(host, className, onResize) {
  const canvas = el('canvas', className);
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const state = { w: 0, h: 0, dpr: 1 };

  let dead = false;
  const resize = (notify = true) => {
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = canvas.clientWidth || host.clientWidth;
    state.h = canvas.clientHeight || host.clientHeight;
    canvas.width = Math.max(1, Math.round(state.w * state.dpr));
    canvas.height = Math.max(1, Math.round(state.h * state.dpr));
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    if (notify && onResize && !dead) onResize(state.w, state.h);
  };

  let timer = 0;
  const onWin = () => { clearTimeout(timer); timer = setTimeout(resize, 120); };
  window.addEventListener('resize', onWin);
  resize(false);
  // premier appel différé : le code appelant a fini de s'initialiser
  queueMicrotask(() => onResize && !dead && onResize(state.w, state.h));

  return {
    canvas, ctx, state,
    destroy() {
      dead = true;
      clearTimeout(timer);
      window.removeEventListener('resize', onWin);
      canvas.remove();
    },
  };
}

/**
 * Boucle d'animation : fn(dt en s, t en s). Se met en pause quand l'onglet est caché.
 * Si l'utilisateur réduit les animations, fn n'est appelé qu'une fois.
 * Renvoie une fonction stop().
 */
export function loop(fn) {
  let raf = 0, last = 0, t = 0, stopped = false;
  const frame = (now) => {
    if (stopped) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    t += dt;
    fn(dt, t);
    raf = requestAnimationFrame(frame);
  };
  const onVis = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!document.hidden && !stopped) raf = requestAnimationFrame(frame);
  };
  if (reduceMotion()) {
    fn(0, 2);
  } else {
    raf = requestAnimationFrame(frame);
    document.addEventListener('visibilitychange', onVis);
  }
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange', onVis);
  };
}

/** Appelle cb(id, index) quand la section affichée au milieu de l'écran change. */
export function sectionSpy(cb) {
  const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
  let current = '';
  const check = () => {
    const mid = window.innerHeight * 0.45;
    let found = els[0];
    for (const s of els) if (s.getBoundingClientRect().top <= mid) found = s;
    // tout en bas de page : dernière section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) found = els[els.length - 1];
    if (found && found.id !== current) {
      current = found.id;
      cb(current, SECTIONS.indexOf(current));
    }
  };
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  check();
  return () => {
    window.removeEventListener('scroll', check);
    window.removeEventListener('resize', check);
  };
}

/** Progression du scroll dans la page, de 0 à 1. */
export function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}
