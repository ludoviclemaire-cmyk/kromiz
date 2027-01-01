# KROMIZ TV — prototype Hisense VIDAA

## Contenu
- `index.html` : interface TV en français.
- `style.css` : thème cinéma noir et or, mise en page grand écran.
- `app.js` : navigation télécommande, catalogue de démonstration, fiches et tentative d'intégration du lecteur externe.

## Mise en ligne GitHub Pages
1. Décompresser l'archive.
2. Déposer les quatre fichiers à la racine du dépôt GitHub.
3. Dans Settings > Pages, choisir Deploy from a branch, `main`, `/ (root)`, puis Save.
4. Ouvrir l'URL GitHub Pages sur le téléviseur.

## Important : prototype et limites
- Le catalogue affiché est une petite sélection de démonstration issue de la page Kromiz fournie. Ce prototype ne récupère pas automatiquement tout le catalogue : il n'existe pas ici d'API officielle vérifiée, et le navigateur peut bloquer les requêtes inter-sites (CORS).
- La fiche et le lecteur externe sont liés à la page Kromiz fournie. Le lecteur est tenté dans une iframe via `https://sharecloudy.com/iframe/7b012e48`. Le fournisseur peut interdire l'intégration (en-têtes anti-iframe, cookies, DRM ou autres restrictions). Si cela arrive, le bouton d'ouverture de la fiche Kromiz reste disponible.
- La lecture intégrée n'est pas garantie sur VIDAA. Aucun flux vidéo n'est extrait, déprotégé ou contourné.
- Pour une vraie application publiée dans le magasin VIDAA, un processus partenaire VIDAA peut être nécessaire. Cette archive est une web app de test, pas un paquet officiel VIDAA.

## Télécommande
Flèches pour déplacer le focus, OK/Entrée pour sélectionner, Retour/Echap pour revenir à l'écran précédent.
