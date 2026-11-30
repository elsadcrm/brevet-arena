# BREVET ARENA 2027 — pilote local

Application React + TypeScript + Vite. Première version centrée sur les mathématiques et l'entraînement répétitif par thème.

## Prérequis
- Node.js et npm
- Linux / macOS / Windows avec terminal

## Démarrer
```bash
npm install
npm run dev
```
Ouvrir l'adresse locale affichée par Vite, généralement http://localhost:5173.

## Vérifier la compilation
```bash
npm run build
```

## Sauvegarde
La progression est stockée dans le navigateur (LocalStorage). Dans My Stats, utiliser « Exporter ma progression » pour conserver un fichier JSON.

## Contenu pilote
Les exercices actuels sont originaux et rédigés pour l'application. Ils ne sont pas des annales officielles. La bibliothèque d'annales sera ajoutée avec références et liens vers les sujets officiels.

## Structure
- `src/app` : application et navigation
- `src/components` : composants communs
- `src/data` : catalogue des thèmes et exercices
- `src/features/math` : entraînement et moteur mathématique
- `src/lib` : sauvegarde locale
- `src/styles` : design responsive
- `src/types` : types TypeScript
