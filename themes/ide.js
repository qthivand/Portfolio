// ide.js — effets du thème « IDE »
//  • onglets de fichiers sous la barre de titre, un par section,
//    l'onglet actif suit la section affichée (clic = aller à la section)
//  • barre d'état bleue en bas : branche, erreurs, « Ln x, Col y » qui
//    avance avec le scroll, encodage, cible STM32

import { el, sectionSpy } from './_kit.js';

const FILES = [
  { id: 'accueil', name: 'main.c', icon: 'C', color: '#519ABA' },
  { id: 'a-propos', name: 'a_propos.h', icon: 'h', color: '#A074C4' },
  { id: 'competences', name: 'competences.c', icon: 'C', color: '#519ABA' },
  { id: 'projets', name: 'projets.c', icon: 'C', color: '#519ABA' },
  { id: 'parcours', name: 'parcours.log', icon: '≡', color: '#CBCB41' },
  { id: 'contact', name: 'contact.json', icon: '{}', color: '#CBCB41' },
];

export default function init() {
  const navbar = document.querySelector('.navbar');

  // ---------- Onglets ----------
  const tabs = el('nav', 'ide-tabs');
  tabs.setAttribute('aria-label', 'Fichiers ouverts');
  FILES.forEach((f) => {
    const a = el('a', '', `<b style="color:${f.color}">${f.icon}</b>${f.name}<span class="x" aria-hidden="true">×</span>`);
    a.href = `#${f.id}`;
    a.dataset.id = f.id;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(f.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    tabs.appendChild(a);
  });
  document.body.appendChild(tabs);

  const place = () => { tabs.style.top = `${navbar ? navbar.offsetHeight : 48}px`; };
  place();
  window.addEventListener('resize', place);

  // ---------- Barre d'état ----------
  const status = el('div', 'ide-status', `
    <span>⎇ main</span>
    <span>⊗ 0&nbsp;&nbsp;⚠ 0</span>
    <span class="sp"></span>
    <span class="ln">Ln 1, Col 1</span>
    <span class="opt">Espaces : 2</span>
    <span class="opt">UTF-8</span>
    <span class="opt">LF</span>
    <span class="lang">C</span>
    <span class="opt">STM32L073RZ</span>`);
  status.setAttribute('aria-hidden', 'true');
  document.body.appendChild(status);
  const ln = status.querySelector('.ln');
  const lang = status.querySelector('.lang');

  const LINE = 19; // hauteur d'une "ligne de code" en px
  const onScroll = () => {
    const line = Math.floor(window.scrollY / LINE) + 1;
    ln.textContent = `Ln ${line}, Col ${(line * 7) % 41 + 1}`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const stopSpy = sectionSpy((id) => {
    tabs.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.dataset.id === id));
    const f = FILES.find((x) => x.id === id);
    lang.textContent = f && f.name.endsWith('.json') ? 'JSON' : f && f.name.endsWith('.log') ? 'Log' : 'C';
    const on = tabs.querySelector('a.on');
    if (on && (on.offsetLeft < tabs.scrollLeft || on.offsetLeft + on.offsetWidth > tabs.scrollLeft + tabs.clientWidth)) {
      tabs.scrollLeft = on.offsetLeft - 20;
    }
  });

  return () => {
    stopSpy();
    window.removeEventListener('resize', place);
    window.removeEventListener('scroll', onScroll);
    tabs.remove();
    status.remove();
  };
}
