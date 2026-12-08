# Site EPSA : français et anglais

- Pages françaises : `src/pages/`
- Pages anglaises : `src/pages/en/` (même nom de fichier)

## Modifier une page
Faire la modification dans les DEUX fichiers (texte, photo ou design).

## Ajouter une nouvelle page
1. Créer la page française dans `src/pages/`.
2. La copier dans `src/pages/en/`, avec le même nom, et la traduire.
3. Dans la copie, ajouter un `../` aux imports (`'../layouts/...'` devient `'../../layouts/...'`).
4. Faire commencer les liens internes par `/en/`.

Le bouton FR / EN apparaît automatiquement.

## Ajouter une nouvelle voiture (exemple : `nouvelle`)
1. Mettre ses photos dans `src/assets/nouvelle/` et son logo dans `public/`.
2. Copier `src/pages/paddock/osiriz.astro` en `src/pages/paddock/nouvelle.astro`.
3. Dans la copie, remplacer le nom, le dossier des photos (`/src/assets/osiriz/`), le logo et les textes.
4. Faire de même avec `src/pages/en/paddock/osiriz.astro`.
5. Ajouter une carte en haut de la liste dans `src/pages/paddock.astro` ET `src/pages/en/paddock.astro`.
   Dans la version anglaise, le lien commence par `/en/paddock/`.

Le nombre de monoplaces de l'accueil se met à jour tout seul.

## Menu et pied de page
Un seul fichier chacun, avec les deux langues à l'intérieur.

## Ajouter une newsletter
Un seul fichier dans `src/data/newsletters/`, utilisé par les deux langues.
Copier un fichier existant et remplir `title`, `title_en`, `description`, `description_en`, `date`, `cover`, `pdf`.
Si un PDF anglais existe, ajouter `pdf_en`.

## Ajouter un article de presse
Dans `actu.astro` ET `en/actu.astro`.
