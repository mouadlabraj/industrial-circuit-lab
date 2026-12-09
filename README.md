# Arduino Lab — portfolio Tinkercad

Petit site statique (HTML, CSS et JavaScript) prêt à publier avec GitHub Pages.

## Ajouter les liens Tinkercad

1. Dans Tinkercad, ouvre chaque circuit puis choisis **Share / Partager**.
2. Active le partage public ou le lien public, puis copie le lien fourni.
3. Ouvre `script.js` et colle le lien entre les guillemets dans le projet correspondant, par exemple :

```js
{ name: 'Super Kieran-Vihelmo', shareUrl: 'https://www.tinkercad.com/things/TON-LIEN' },
```

4. Enregistre `script.js`. Le bouton du projet devient alors actif.

Les circuits affichés sur la capture étaient privés. Tant que tu ne crées pas de lien public, les boutons restent volontairement désactivés. Vérifie qu'il n'y a aucune information personnelle dans les noms ou dans les circuits avant de les rendre publics.

## Publier avec GitHub Pages

1. Crée un dépôt public GitHub, par exemple `tinkercad-portfolio`.
2. Envoie les fichiers `index.html`, `styles.css`, `script.js` et `README.md` à la racine du dépôt.
3. Ouvre **Settings → Pages**.
4. Dans **Build and deployment**, choisis **Deploy from a branch**, puis `main` et `/(root)`, puis **Save**.
5. Quand GitHub affiche l'adresse du site dans **Settings → Pages**, ouvre-la et vérifie les boutons.

Le site est en français au départ. Le sélecteur propose aussi l'anglais et l'arabe, et le bouton lune/soleil change le thème.
