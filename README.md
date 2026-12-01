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

## Publication

Le site est publié par GitHub Pages depuis la branche `main` (dossier racine), à l'adresse `https://tisselia.fr/`. L'adresse `www.tisselia.fr` redirige vers elle.

* Le domaine est réglé dans le dépôt, rubrique Settings > Pages, champ « Custom domain » (`tisselia.fr`). GitHub le garde dans le fichier `CNAME` : ne pas le supprimer.
* Chez OVH, la zone DNS de tisselia.fr porte quatre enregistrements A vers GitHub (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) et un CNAME `www` vers `davidpuzos-crypto.github.io.`. Les lignes MX et SPF servent aux e-mails et ne doivent pas être modifiées.
* Cocher « Enforce HTTPS » dans Settings > Pages dès que GitHub a délivré le certificat.
* Vérifier le domaine dans les réglages du compte GitHub (Settings > Pages > Add a domain) et garder ensuite la ligne TXT `_github-pages-challenge-davidpuzos-crypto` dans la zone OVH. Cela empêche un autre compte GitHub d'utiliser le domaine si le site était un jour désactivé.

Toute modification fusionnée dans `main` est en ligne une à deux minutes plus tard. Les adresses canoniques, le plan du site (`sitemap.xml`) et les images de partage supposent que le site est servi à l'adresse `https://tisselia.fr/`.

## Référencement et partage

Ce qui est en place dans chaque page :

* un titre et une description propres à la page, d'une longueur adaptée aux résultats de recherche ;
* une adresse canonique, pour qu'une même page ne soit pas indexée sous deux adresses ;
* les balises de partage lues par LinkedIn, WhatsApp, Facebook, X, Slack et les messageries, avec une image de 1200 × 630 pixels (`partage.png` pour tout le site, `partage-recherche.png` pour la page de recherche) ;
* des données structurées (schema.org) qui décrivent l'association, son adresse, ses numéros SIREN et RNA, ses fondateurs, le site et le projet de recherche ;
* un plan du site (`sitemap.xml`), un fichier `robots.txt`, des icônes pour les onglets, les téléphones et les résultats de recherche.

Ce qu'il reste à faire une fois le site en ligne :

1. Déclarer le site dans la Google Search Console (propriété de type « Domaine », validée par un enregistrement DNS), puis y soumettre `https://tisselia.fr/sitemap.xml`. Faire de même dans Bing Webmaster Tools, qui alimente aussi d'autres moteurs.
2. Sur tisselia.com, remplacer la page `/laboratoire/` par une redirection permanente (301) vers `https://tisselia.fr/`. L'accueil du nouveau site reprend le texte de cette page. Sans redirection, les moteurs verraient deux fois le même contenu et garderaient l'ancienne page.
3. Ajouter sur tisselia.com un lien vers tisselia.fr. Un lien depuis un site déjà connu est le moyen le plus rapide de faire découvrir le nouveau.
4. Avant de partager une page sur LinkedIn, passer son adresse dans l'outil Post Inspector de LinkedIn. Il affiche l'aperçu et force sa mise à jour quand l'image ou le titre ont changé.
5. Mettre à jour le site déclaré au répertoire national des associations, qui indique encore tisselia.com.

Quand une page change, mettre à jour sa date dans `sitemap.xml` (balise `lastmod`).

## Voir le site sur son ordinateur

Depuis le dossier du dépôt, lancer la commande suivante puis ouvrir `http://localhost:8000`.

```bash
python3 -m http.server 8000
```

## Modifier le site

* L'en-tête et le pied de page sont répétés dans chaque page. Un changement de menu doit être reporté dans les sept fichiers.
* Les textes suivent la typographie française. Les espaces insécables sont écrites `&nbsp;` (avant les deux-points, dans les guillemets, avant le signe %) et `&#8239;` (avant le point d'interrogation, le point d'exclamation et le point-virgule).
* Le titre et la description d'une page figurent plusieurs fois dans son en-tête (balises `title`, `description`, `og:` et `twitter:`, données structurées). Les modifier partout à la fois.

### Ajouter une publication

Dans `publications.html`, ajouter un bloc dans une liste `<ul class="pubs">`. Pour une première publication scientifique, créer une section sur le modèle de « Dans la presse ».

```html
<li class="pub">
  <p class="pub__kind">Article scientifique <span class="tag">2027</span></p>
  <div>
    <h3 class="pub__title"><a href="https://adresse-de-l-article">Titre de l'article</a></h3>
    <p class="pub__ref">Auteurs, revue <cite>Nom de la revue</cite>, numéro, pages.</p>
  </div>
</li>
```

## Identité visuelle

L'identité est propre à l'association et ne reprend pas la charte de la société Tisselia.

* Le signe est une tuile qui porte un carré et deux cercles. Le carré figure la machine, les cercles les personnes.
* Trois couleurs, le blanc du papier, l'encre (`#16140f`) et le jaune (`#ffd84d`).
* Trois polices libres, hébergées sur le site. Young Serif pour les titres, Schibsted Grotesk pour le texte, Spline Sans Mono pour les repères. Leurs licences (SIL Open Font License) sont dans `assets/fonts`.

Le site ne dépose aucun cookie et n'appelle aucun service tiers.

### Les fichiers du logo

Ils sont dans `assets/img`. Les lettres y sont vectorisées, les fichiers s'utilisent donc sans installer de police.

| Fichier | Usage |
| --- | --- |
| `logo.svg` | Logo complet, pour un fond clair ou jaune |
| `logo-inverse.svg` | Logo complet, pour un fond sombre |
| `logo.png` | Logo complet sur fond transparent, pour les documents |
| `signe.svg` | Le signe seul |
| `icone-512.png` | Le signe sur fond jaune, pour une photo de profil |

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
