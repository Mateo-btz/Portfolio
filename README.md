# Portfolio — Matéo Balthazard

Site portfolio en React 18, construit avec [Vite](https://vite.dev/) et React Router 6.

## Prérequis

Node.js 18 ou plus récent.

## Scripts

| Commande          | Rôle                                                         |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Serveur de développement (http://localhost:5173)             |
| `npm run build`   | Build de production dans le dossier `build/`                 |
| `npm run preview` | Sert le build localement pour vérifier avant mise en ligne   |

## Déploiement

Le site utilise des URL « propres » (`/Portfolio`, `/Contact`…). L'hébergeur doit
renvoyer `index.html` pour toute URL inconnue (réécriture SPA), sinon un
rafraîchissement sur une page autre que l'accueil donnera une 404.

## Structure

- `index.html` : point d'entrée HTML
- `src/main.jsx` : montage React + routeur
- `src/App.jsx` : déclaration des routes
- `src/Layout.jsx` : en-tête, navigation (menu burger sur mobile) et réseaux sociaux
- `src/*.jsx` : une page par fichier
- `src/styles.css` : tous les styles, pensés « mobile first »
- `public/` : fichiers servis tels quels (CV, favicon, manifest)
