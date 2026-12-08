# Cinéclub

Une petite application React pour composer et retrouver sa collection personnelle de films.

## Fonctionnalités

- Ajouter un film avec son titre, sa description, l’URL de son affiche et une note.
- Modifier ou supprimer un film existant.
- Filtrer la collection par titre et par note minimale.
- Retrouver la collection après rechargement grâce au stockage local du navigateur.

La collection de démonstration est chargée au premier lancement. Les modifications sont ensuite enregistrées dans `localStorage`.

## Démarrer le projet

```sh
npm install
npm run dev
```

Pour générer la version de production : `npm run build`.
