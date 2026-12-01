# Site de Tisselia Social Lab

Site de Tisselia Social Lab, association loi 1901 qui conduit des recherches sur l'intelligence artificielle et les relations de soin et d'accompagnement. Il présente l'association et sa recherche principale, « Parentalité et intelligence artificielle ».

Le site est fait de pages HTML simples. Il n'a ni outil de construction ni dépendance, et se publie tel quel avec GitHub Pages.

## Les pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil |
| `recherche.html` | La recherche « Parentalité et intelligence artificielle » |
| `association.html` | L'association, l'équipe, la gouvernance, l'indépendance |
| `publications.html` | Publications et reprises dans la presse |
| `contact.html` | Devenir partenaire, nous écrire |
| `mentions-legales.html` | Mentions légales et données personnelles |
| `404.html` | Page affichée quand une adresse n'existe pas |

Le dossier `assets` contient la feuille de style (`css/site.css`), le script (`js/site.js`), les polices (`fonts`) et les images (`img`).

## Avant la mise en ligne

1. Compléter les passages marqués « à compléter ». Ils sont encadrés en pointillé dans les pages et repérables dans le code par l'attribut `data-todo`. Il en reste deux, la direction de la publication (`mentions-legales.html`) et la composition du bureau et du conseil d'administration (`association.html`).
2. Vérifier que la boîte `contact@tisselia.fr` existe. Sinon, remplacer cette adresse dans toutes les pages.
3. Relire les textes. Ils reprennent le dossier de présentation de la recherche, qui était une version de travail.
4. Vérifier que les engagements affichés sont exacts, en particulier la publication des résultats en accès libre et la séparation des comptes avec la société Tisselia.

## Publier avec GitHub Pages

1. Fusionner la branche de travail dans `main`.
2. Dans les réglages du dépôt, rubrique Pages, choisir « Deploy from a branch », la branche `main` et le dossier racine.
3. Retirer le domaine `www.tisselia.fr` des réglages Pages de l'ancien dépôt, puis l'indiquer ici dans le champ « Custom domain ». GitHub crée alors le fichier `CNAME`.
4. Cocher « Enforce HTTPS » une fois le certificat délivré.

Les adresses canoniques, le plan du site (`sitemap.xml`) et l'image de partage supposent que le site est servi à l'adresse `https://www.tisselia.fr/`.

## Voir le site sur son ordinateur

Depuis le dossier du dépôt, lancer la commande suivante puis ouvrir `http://localhost:8000`.

```bash
python3 -m http.server 8000
```

## Modifier le site

* L'en-tête et le pied de page sont répétés dans chaque page. Un changement de menu doit être reporté dans les sept fichiers.
* Les textes suivent la typographie française. Les espaces insécables sont écrites `&nbsp;` (avant les deux-points, dans les guillemets, avant le signe %) et `&#8239;` (avant le point d'interrogation, le point d'exclamation et le point-virgule).
* Pour ajouter une publication, copier un bloc `<li class="pub">` dans `publications.html`.

## Identité visuelle

L'identité est propre à l'association et ne reprend pas la charte de la société Tisselia.

* Le signe réunit deux cercles et un carré. Les cercles figurent les personnes, le carré la machine.
* Trois couleurs, le blanc du papier, l'encre (`#16140f`) et le jaune (`#ffd84d`).
* Trois polices libres, hébergées sur le site. Young Serif pour les titres, Schibsted Grotesk pour le texte, Spline Sans Mono pour les repères. Leurs licences (SIL Open Font License) sont dans `assets/fonts`.

Le site ne dépose aucun cookie et n'appelle aucun service tiers.

## Illustrations et photos

Les illustrations sont des mosaïques de tuiles. Chaque tuile est un carré qui porte une figure simple (une lune, un écran, deux cercles reliés, une grille de points). On les trouve dans l'en-tête des pages, à côté des axes de la recherche et dans le galon qui précède le pied de page.

Une tuile peut porter une photo à la place d'une figure. Il suffit de remplacer une tuile d'une mosaïque par ce bloc. La photo est recadrée en carré et passée en noir et blanc.

```html
<span class="tile tile--photo"><img src="assets/img/nom-de-la-photo.jpg" alt="Ce que montre la photo"></span>
```

Pour une photo dans le texte, avec sa légende.

```html
<figure class="photo">
  <span class="photo__frame"><img src="assets/img/nom-de-la-photo.jpg" alt="Ce que montre la photo"></span>
  <figcaption>Légende et crédit de la photo.</figcaption>
</figure>
```

Les photos se rangent dans `assets/img`. Une largeur de 1 600 pixels suffit.
