# Spécification de projet — Deezer Mini Player

## Objectif
Créer une application web simple qui permet à un utilisateur de rechercher des morceaux à l'aide de l'API Deezer, d'afficher les résultats en cartes et d'écouter des extraits de 30 secondes.

## Fonctionnalités minimales (MVP)
- Barre de recherche (texte) — recherche sur titres, artistes, albums.
- Appel à l'API Deezer pour récupérer les résultats.
- Affichage des résultats sous forme de cartes (image + meta).
- Bouton play/stop sur chaque carte pour écouter l'extrait (`preview`).
- Gestion simple des erreurs et indication d'absence de résultats.
- Design responsive.

## Périmètre technique
- Frontend : HTML + CSS + JavaScript (aucun framework).
- API : Deezer (https://api.deezer.com) via JSONP (paramètre `output=jsonp`).
- Hébergement : GitHub Pages (site statique).

## Structure des fichiers
- `index.html` — page principale.
- `styles.css` — styles.
- `app.js` — logique JavaScript.
- `README.md`, `specification.md`.

## Critères d'acceptation
- L'application effectue une recherche et affiche des cartes correspondantes.
- Cliquer sur play joue l'aperçu audio, un seul extrait est joué à la fois.
- L'application est responsive et fonctionne sur mobile.
