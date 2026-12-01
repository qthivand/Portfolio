# Portfolio — Quentin Thivand

Portfolio personnel d'étudiant en **BUT GEII** (Génie Électrique et Informatique Industrielle),
parcours **Électronique et Systèmes Embarqués**, à l'IUT d'Annecy.

🔗 **Site en ligne : [portfolioqt.netlify.app](https://portfolioqt.netlify.app/)**

## Contenu

- **À propos** : parcours, centres d'intérêt
- **Compétences** : électronique, systèmes embarqués (STM32, FPGA), programmation, CAO, réseaux
- **Projets** : boîte noire moto (SAE), bras robot fait maison, gestionnaire documentaire ADM, et d'autres projets d'électronique
- **Parcours** : formation et stages
- **Contact**, avec le CV en téléchargement

## Structure

```
├── index.html          page principale
├── style.css           styles de base
├── script.js           animations et interactions
├── themes/             thème « IDE » (couleurs façon éditeur de code, onglets, barre d'état)
├── images/             photos et captures des projets
└── docs/               CV, dossiers et rapports de projets (PDF)
```

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée (par défaut http://localhost:5173).

Build de production : `npm run build` (le dossier `docs/` est copié dans `dist/`).

## Technologies

HTML, CSS, JavaScript, [Vite](https://vitejs.dev/).
