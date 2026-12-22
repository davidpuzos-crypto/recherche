# Site de Tisselia Social Lab

Site de Tisselia Social Lab, association loi 1901 qui conduit des recherches sur l'intelligence artificielle et les relations de soin et d'accompagnement. Il présente l’association et sa recherche principale, « Le village et la machine ».

Le site est fait de pages HTML simples, publiées telles quelles par GitHub Pages. Ces pages sont assemblées par un petit script à partir des sources du dossier `outils`. Le script ne demande que Node.js, sans aucune dépendance à installer.

## Les pages

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil : l'association, son objet, son projet associatif, ses terrains, sa méthode, son équipe, ses chantiers, la vision commune avec la société Tisselia |
| `recherche.html` | La recherche *Le village et la machine* : contexte, premiers résultats, question, axes, restitution, calendrier, éthique |
| `publications.html` | Publications et reprises dans la presse |
| `contact.html` | Devenir partenaire, nous écrire |
| `mentions-legales.html` | Mentions légales et données personnelles |
| `association.html` | Ancienne adresse de la page de l'association : renvoie vers l'accueil, en gardant la section demandée. Google lit ce renvoi immédiat comme une redirection permanente ; la page n'a donc pas de balise noindex, qui contredirait sa balise canonique |
| `404.html` | Page affichée quand une adresse n'existe pas |

Le dossier `assets` contient la feuille de style (`css/site.css`), le script (`js/site.js`), les polices (`fonts`), les images (`img`) et le projet associatif (`docs`).

## Ce qu'il reste à compléter

1. Après le 17 décembre, présenter la gouvernance sur la page d'accueil, qui présente l'association (composition du bureau et du conseil d'administration). Rien n'en est dit pour l'instant.
2. Au même moment, indiquer dans les mentions légales le nom de la personne qui dirige la publication. La loi demande ce nom. La page dit pour l'instant que la direction de la publication est assurée par la présidence de l'association.
3. Mettre à jour l’accueil quand un chantier avance (comité scientifique, partenariats, programme, publications).
4. L'adresse affichée sur le site, comme dans le projet associatif (PDF), est `contact@tisselia.fr`. Chez OVH, c'est une redirection (Web Cloud, Emails, MX Plan, tisselia.fr, Emails, Gestion des redirections) vers `davidpuzos@tisselia.org`, sans copie locale. Si la boîte de destination change, modifier cette redirection chez OVH : le site n'a pas à changer.
5. Vérifier que les engagements affichés sont exacts, en particulier la publication des résultats en accès libre et la séparation des comptes avec la société Tisselia.

## Publication

Le site est publié par GitHub Pages depuis la branche `main` (dossier racine), à l'adresse `https://tisselia.fr/`. L'adresse `www.tisselia.fr` redirige vers elle.

* Le domaine est réglé dans le dépôt, rubrique Settings > Pages, champ « Custom domain » (`tisselia.fr`). GitHub le garde dans le fichier `CNAME` : ne pas le supprimer.
* Chez OVH, la zone DNS de tisselia.fr porte quatre enregistrements A vers GitHub (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) et un CNAME `www` vers `davidpuzos-crypto.github.io.`. Les lignes MX et SPF servent aux e-mails et ne doivent pas être modifiées.
* Cocher « Enforce HTTPS » dans Settings > Pages dès que GitHub a délivré le certificat.
* Vérifier le domaine dans les réglages du compte GitHub (Settings > Pages > Add a domain) et garder ensuite la ligne TXT `_github-pages-challenge-davidpuzos-crypto` dans la zone OVH. Cela empêche un autre compte GitHub d'utiliser le domaine si le site était un jour désactivé.

Toute modification fusionnée dans `main` est en ligne une à deux minutes plus tard. Les adresses canoniques, le plan du site (`sitemap.xml`) et les images de partage supposent que le site est servi à l'adresse `https://tisselia.fr/`.

### Le domaine tisselia.org

Le domaine `tisselia.org` est enregistré chez Squarespace (l'ancien Google Domains), pas chez OVH. Il arrive à échéance le 11 mars 2027 : vérifier que le renouvellement automatique est activé.

* Sa messagerie est Google Workspace. C'est elle qui reçoit, via la redirection de `contact@tisselia.fr`, les messages écrits à l'association.
* Son adresse web renvoie vers un site Google Sites. Il a été réglé le 2 décembre 2026 pour mener au site de l'association : dans le tableau de bord des domaines de Squarespace, la règle de redirection (rubrique Site web) a pour destination `tisselia.fr`, en redirection permanente (301), sans conserver les chemins. Squarespace annonce jusqu'à 48 heures pour que le changement soit visible partout.

## Référencement et partage

Ce qui est en place dans chaque page :

* un titre et une description propres à la page, d'une longueur adaptée aux résultats de recherche ;
* une adresse canonique, pour qu'une même page ne soit pas indexée sous deux adresses ;
* les balises de partage lues par LinkedIn, WhatsApp, Facebook, X, Slack et les messageries, avec une image de 1200 × 630 pixels (`partage.png` pour tout le site, `partage-recherche.png` pour la page de recherche) ;
* des données structurées (schema.org) qui décrivent l'association, son adresse, ses numéros SIREN et RNA, ses fondateurs, le site et le projet de recherche ;
* un plan du site (`sitemap.xml`), un fichier `robots.txt`, des icônes pour les onglets, les téléphones et les résultats de recherche.

Ce qu'il reste à faire :

1. Déclarer le site dans la Google Search Console (propriété de type « Domaine », validée par un enregistrement DNS), puis y soumettre `https://tisselia.fr/sitemap.xml`. Faire de même dans Bing Webmaster Tools, qui alimente aussi d'autres moteurs.
2. Sur tisselia.com, remplacer la page `/laboratoire/` par une redirection permanente (301) vers `https://tisselia.fr/`. L'accueil du nouveau site reprend le texte de cette page. Sans redirection, les moteurs verraient deux fois le même contenu et garderaient l'ancienne page.
3. Ajouter sur tisselia.com un lien vers tisselia.fr. Un lien depuis un site déjà connu est le moyen le plus rapide de faire découvrir le nouveau.
4. Avant de partager une page sur LinkedIn, passer son adresse dans l'outil Post Inspector de LinkedIn. Il affiche l'aperçu et force sa mise à jour quand l'image ou le titre ont changé.
5. Mettre à jour le site déclaré au répertoire national des associations, qui indique encore tisselia.com.

## Modifier le site

Les fichiers `.html` de la racine et `sitemap.xml` sont produits par le script. Il ne faut pas les modifier à la main, car la prochaine construction effacerait le changement. On modifie les sources, puis on reconstruit.

| Source | Rôle |
| --- | --- |
| `outils/pages/` | Le contenu de chaque page, précédé de son titre et de sa description |
| `outils/gabarit.html` | Ce qui est commun à toutes les pages : en-tête, menu, pied de page |
| `outils/tuiles.mjs` | Les illustrations : tuiles, murs de tuiles, grilles de points, galon |
| `outils/build.mjs` | Le script qui assemble le tout |
| `assets/css/site.css` | La mise en forme et les animations |
| `assets/js/site.js` | Le menu, les boutons de copie, le déclenchement des animations |

Pour reconstruire les pages, depuis la racine du dépôt :

```bash
node outils/build.mjs
```

Pour voir le résultat sur son ordinateur, lancer la commande suivante puis ouvrir `http://localhost:8000`.

```bash
python3 -m http.server 8000
```

Il faut aussi reconstruire les pages après toute modification de `assets/css/site.css` ou de `assets/js/site.js`. Le script inscrit dans chaque page l'empreinte de ces deux fichiers (`site.css?v=…`). Ainsi, après une mise à jour, le navigateur d'un visiteur ne peut pas afficher une page neuve avec un ancien fichier gardé en mémoire.

Le script s'occupe de la typographie française. Dans les sources, on écrit le texte normalement, avec une apostrophe droite et une espace simple avant les deux-points, le point d'interrogation, le point-virgule et le signe %. Il met aussi à jour la date des pages dans `sitemap.xml`.

Les sources emploient quelques raccourcis entre doubles accolades.

| Raccourci | Ce qu'il produit |
| --- | --- |
| `{{icon:arrow}}` | Une icône. Existent aussi `out`, `mail` et `copy` |
| `{{tuile:nuit:ink}}` | Une tuile, par son nom et sa couleur |
| `{{mur:accueil}}` | Le mur de tuiles d'un en-tête de page |
| `{{gaufre:65}}` | Une grille de cent points, dont 65 allumés |
| `{{mots:Titre de la page}}` | Un titre dont les mots arrivent l'un après l'autre |
| `{{photo:assets/img/nom.jpg\|Ce que montre la photo}}` | Une tuile qui porte une photo |
| `{{url}}` | L'adresse complète de la page |

### Ajouter une publication

Dans `outils/pages/publications.html`, ajouter un bloc dans une liste `<ul class="pubs">` : les textes parus vont dans la section « À lire dès maintenant », et les reprises dans la presse dans « Dans la presse ». Pour qu'un texte soit aussi décrit aux moteurs de recherche, l'ajouter à la liste `writings` de `outils/build.mjs`. Penser enfin à mettre à jour le chantier « Les premières publications » de l'accueil.

```html
<li class="pub">
  <p class="pub__kind">Article scientifique <span class="tag">2027</span></p>
  <div>
    <h3 class="pub__title"><a href="https://adresse-de-l-article">Titre de l'article</a></h3>
    <p class="pub__ref">Auteurs, revue <cite>Nom de la revue</cite>, numéro, pages.</p>
  </div>
</li>
```

### Faire avancer un chantier

L'accueil liste les chantiers en cours. Chacun est un bloc de `outils/pages/index.html`. Le point qui bat signale ce qui est en cours. Quand un chantier est terminé, retirer `status--live` et changer le libellé.

```html
<li class="work">
  <p class="work__status"><span class="status status--live"><span class="status__dot"></span>En cours de constitution</span></p>
  <h3 class="work__title">Le comité scientifique</h3>
  <p class="work__text">Texte du chantier.</p>
</li>
```

## Le projet associatif

Le projet associatif, *Le village et la machine*, est le fichier `assets/docs/le-village-et-la-machine-projet-associatif.pdf`. Il se télécharge depuis l'accueil (section « Notre projet associatif »), la page des publications et la page de contact. Le plan du site le signale aux moteurs de recherche.

Pour publier une nouvelle version :

1. L'exporter depuis le fichier source en qualité standard (150 à 200 points par pouce) plutôt qu'en qualité impression, pour garder un fichier léger.
2. Lui donner exactement le même nom que l'ancien et le placer dans `assets/docs`, à la place de l'ancien.
3. Reconstruire les pages avec `node outils/build.mjs`. La taille affichée dans les pages se met à jour toute seule. Si le nombre de pages change, corriger « 17 pages » dans les sources.

La version en ligne a été allégée de 16,5 Mo à 6,3 Mo, sans changer son contenu, et son titre interne a été corrigé. Les images des pages sont passées à 200 points par pouce, et la couche de texte est conservée pour la recherche et les lecteurs d'écran.

La couverture affichée sur l'accueil est `assets/img/projet-associatif-couverture-480.jpg` (et sa version en double définition, `-960.jpg`). Il faut la remplacer si la couverture du document change.

## Identité visuelle

L'identité est propre à l'association et ne reprend pas la charte de la société Tisselia.

* Le signe est une tuile qui porte un carré et deux cercles. Le carré figure la machine, les cercles les personnes.
* Trois couleurs, le blanc du papier, l'encre (`#16140f`) et le jaune (`#ffd84d`).
* Trois polices libres, hébergées sur le site. Young Serif pour les titres, Schibsted Grotesk pour le texte, Spline Sans Mono pour les repères. Leurs licences (SIL Open Font License) sont dans `assets/fonts`.

Le site ne dépose aucun cookie et n'appelle aucun service tiers. Il retient seulement, dans le navigateur du visiteur, son choix de mettre les animations en pause.

### Les fichiers du logo

Ils sont dans `assets/img`. Les lettres y sont vectorisées, les fichiers s'utilisent donc sans installer de police.

| Fichier | Usage |
| --- | --- |
| `logo.svg` | Logo complet, pour un fond clair ou jaune |
| `logo-inverse.svg` | Logo complet, pour un fond sombre |
| `logo.png` | Logo complet sur fond transparent, pour les documents |
| `signe.svg` | Le signe seul |
| `icone-512.png` | Le signe sur fond jaune, pour une photo de profil |

## Illustrations

Les illustrations sont faites de tuiles. Chaque tuile est un carré qui porte une figure simple, dessinée dans `outils/tuiles.mjs`.

* Les figures : `parent`, `machine`, `relation`, `tiers`, `nuit`, `voix`, `ondes`, `texte`, `points`, `regard`, `etapes`, `partenariat`, `enveloppe`, `guillemets`, `horloge`, `bulles`, `cercle`, `anneau`, `carre`, `quart`, `quartbis`, `demi`, `damier`.
* Les couleurs : `ink` (fond sombre), `paper` (fond blanc), `sun` (fond jaune), `pale` (fond jaune pâle).

Chaque en-tête de page porte un mur de tuiles. Ses tuiles ont deux faces, données par paires dans `outils/tuiles.mjs`. Le mur de l'accueil s'ouvre sur une scène plus grande, une question et la réponse qui s'écrit. Le galon qui défile au-dessus du pied de page est décrit dans `outils/gabarit.html`.

## Animations

Tout ce qui bouge est réglé dans la partie « Mouvement » de `assets/css/site.css`.

* Rien ne bouge sans la classe `motion`, posée sur la page par un court script placé dans son en-tête. Sans JavaScript, le site est complet et immobile.
* Si le visiteur a demandé à son appareil de réduire les animations, le site reste immobile.
* Un bouton placé près du mur de tuiles, repris dans le pied de page, met les animations en pause et les relance. Le choix est retenu d'une page à l'autre.
* Les animations hors de l'écran sont mises en pause, pour ménager les téléphones.

Ce qui s'anime : le mur de tuiles (les figures vivent, une tuile se retourne de temps à autre ou au passage de la souris), les titres, les blocs qui se posent au fil du défilement, l'heure et les grilles de points de la section « De jour comme de nuit », le schéma du tiers qui suit la lecture des trois constats, la frise du calendrier, le galon du pied de page et le passage d'une page à l'autre.

## Photos

Quatre photos d'illustration, sous licence CC0 (domaine public), sont dans `assets/img/photos` en WebP et en deux tailles. Elles viennent de [freestocks.org](https://freestocks.org) (`main-enfant`, `tasse`) et de [negativespace.co](https://negativespace.co) (`conversation`, `telephone`). La page des mentions légales le dit et précise que les personnes montrées ne participent pas aux recherches.

| Fichier | Où |
| --- | --- |
| `main-enfant` | Accueil, grande photo entre « Notre objet » et le projet associatif |
| `conversation` | Accueil, « Comment nous travaillons » |
| `telephone` | Page recherche, « En bref » |
| `tasse` | Page recherche, « La restitution » |

Pour remplacer une photo, garder le même nom et les deux largeurs (700 et 1400 pixels, 1200 et 2400 pour la grande). Choisir de préférence des mains, des dos ou des scènes sans visage identifiable, surtout avec des enfants.

Une photo apparaît sous un volet jaune qui glisse, puis fait un très lent travelling. Les réglages sont dans `assets/css/site.css` (classes `.shot`). Sans animations, elle est simplement là. Le code d'une photo :

```html
<figure class="shot shot--card">
  <span class="shot__frame"><img src="assets/img/photos/nom-700.webp" srcset="assets/img/photos/nom-700.webp 700w, assets/img/photos/nom-1400.webp 1400w" sizes="(min-width: 56rem) 30rem, 92vw" width="1400" height="933" alt="Ce que montre la photo" loading="lazy" decoding="async"></span>
</figure>
```

`shot--card` la pose sur un aplat de couleur, `shot--band` en fait une grande image d'un bord à l'autre.

Une tuile des mosaïques peut aussi porter une photo à la place d'une figure : dans la source d'une page, remplacer un raccourci `{{tuile:…}}` par un raccourci `{{photo:…}}`. La photo est recadrée en carré et passée en noir et blanc.
