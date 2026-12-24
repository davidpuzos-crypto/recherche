// Assemble les pages du site à partir d'un gabarit commun et des sources du dossier « pages ».
// Usage, depuis la racine du dépôt : node outils/build.mjs
// Le résultat (les fichiers .html de la racine et sitemap.xml) est publié tel quel par GitHub Pages.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { expandTiles } from './tuiles.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = process.argv[2] || join(here, '..');
const SITE = 'https://tisselia.fr/';
const TODAY = process.env.DATE_SITE || new Date().toISOString().slice(0, 10);
const layout = readFileSync(join(here, 'gabarit.html'), 'utf8');

// L'adresse de la feuille de style et du script porte l'empreinte de leur contenu. Quand l'un des deux
// change, son adresse change aussi : le navigateur ne peut plus afficher une page neuve avec un ancien
// fichier gardé en mémoire. Il faut donc reconstruire les pages après toute modification de ces fichiers.
const stamp = (file) => createHash('sha256').update(readFileSync(join(OUT, file))).digest('hex').slice(0, 10);
const versions = { css: stamp('assets/css/site.css'), js: stamp('assets/js/site.js') };

// Le projet associatif (PDF). Pour le remplacer, garder le même nom de fichier et reconstruire :
// la taille affichée dans les pages se met à jour toute seule.
const DOC = 'assets/docs/le-village-et-la-machine-projet-associatif.pdf';
const docSize = (statSync(join(OUT, DOC)).size / 1e6).toFixed(1).replace('.', ',') + '&nbsp;Mo';
const icons = {
  arrow: '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  out: '<svg class="icon icon--out" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 5H5v14h14v-5M14 5h5v5M19 5l-8 8"/></svg>',
  mail: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h18v12H3zM3 7l9 7 9-7"/></svg>',
  copy: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg>',
  down: '<svg class="icon icon--down" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v12M6.5 10.5L12 16l5.5-5.5M5 20h14"/></svg>',
};

// Le signe : une tuile, un carré (la machine) au-dessus de deux cercles (les personnes).
const markSvg = (bg, square, circles) => `<svg class="brand__mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="${bg}"/><rect x="36" y="14" width="28" height="28" fill="${square}"/><circle cx="29" cy="71" r="15" fill="${circles}"/><circle cx="71" cy="71" r="11.7" fill="none" stroke="${circles}" stroke-width="6.6"/></svg>`;
const marks = { main: markSvg('#16140f', '#ffd84d', '#fffdf5'), inverse: markSvg('#ffd84d', '#ffffff', '#16140f') };
const expandMarks = (html) => html.replace(/\{\{mark(?::(\w+))?\}\}/g, (_, k) => marks[k || 'main']);

// Typographie française appliquée aux seuls nœuds de texte.
function typo(text) {
  return text
    .replace(/'/g, '’')
    .replace(/(?<=\d) (?=\d{3}(?!\d))/g, '&#8239;')
    .replace(/ ([?!;])/g, '&#8239;$1')
    .replace(/ :/g, '&nbsp;:')
    .replace(/« /g, '«&nbsp;')
    .replace(/ »/g, '&nbsp;»')
    .replace(/ %/g, '&nbsp;%')
    .replace(/\bp\. (\d)/g, 'p.&nbsp;$1')
    .replace(/\bn° /g, 'n°&nbsp;');
}

function typoHtml(html) {
  const out = [];
  const re = /(<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\2>|<[^>]+>)/gi;
  let last = 0, m;
  while ((m = re.exec(html))) {
    out.push(typo(html.slice(last, m.index)));
    out.push(m[0]);
    last = re.lastIndex;
  }
  out.push(typo(html.slice(last)));
  return out.join('');
}

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '’');

// Données structurées (schema.org) : l'association, le site, la page, le fil d'Ariane.
const ORG = SITE + '#association';
const WEBSITE = SITE + '#site';
const people = {
  alyse: {
    '@type': 'Person', '@id': SITE + '#alyse-yilmaz', name: 'Alyse Yilmaz', jobTitle: 'Chercheuse',
    description: 'Docteure en sciences de l’information et de la communication et en psychologie sociale, cofondatrice de Tisselia Social Lab.',
    image: SITE + 'assets/img/alyse-yilmaz.jpg', affiliation: { '@id': ORG },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Université Paris 8' },
    knowsAbout: ['IA et parentalité', 'Médiation numérique', 'Inclusion des publics vulnérables'],
    sameAs: ['https://www.linkedin.com/in/alyse-yilmaz/'],
  },
  david: {
    '@type': 'Person', '@id': SITE + '#david-puzos', name: 'David Puzos', jobTitle: 'Chercheur',
    description: 'Docteur en sciences de l’éducation et géographie sociale, qualifié aux fonctions de maître de conférences, cofondateur de Tisselia Social Lab.',
    image: SITE + 'assets/img/david-puzos.jpg', affiliation: { '@id': ORG },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Université Rennes 2' },
    knowsAbout: ['IA et relations d’accompagnement', 'Environnements capacitants', 'Recherche-action'],
    sameAs: ['https://www.linkedin.com/in/david-puzos-2a3b3814b/'],
  },
};
const personRefs = [{ '@id': people.alyse['@id'] }, { '@id': people.david['@id'] }];
const orgFull = {
  '@type': ['NGO', 'ResearchOrganization'], '@id': ORG, name: 'Tisselia Social Lab', legalName: 'TISSELIA SOCIAL LAB',
  description: 'Association loi 1901 qui conduit des recherches indépendantes sur l’intelligence artificielle et les relations de soin et d’accompagnement.',
  url: SITE, email: 'contact@tisselia.fr', foundingDate: '2025-09-23',
  logo: { '@type': 'ImageObject', url: SITE + 'assets/img/icone-512.png', width: 512, height: 512 },
  image: SITE + 'assets/img/partage.png',
  address: { '@type': 'PostalAddress', streetAddress: '11 bis rue de Moscou', postalCode: '75008', addressLocality: 'Paris', addressCountry: 'FR' },
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'SIREN', value: '992052605' },
    { '@type': 'PropertyValue', propertyID: 'RNA', value: 'W751280875' },
  ],
  founder: personRefs,
  knowsAbout: ['Intelligence artificielle générative', 'Parentalité', 'Périnatalité', 'Relation de soin et d’accompagnement'],
};
const orgShort = { '@type': ['NGO', 'ResearchOrganization'], '@id': ORG, name: 'Tisselia Social Lab', url: SITE };
const website = { '@type': 'WebSite', '@id': WEBSITE, url: SITE, name: 'Tisselia Social Lab', alternateName: 'Tisselia Social Lab, association de recherche', inLanguage: 'fr-FR', publisher: { '@id': ORG } };
const project = {
  '@type': 'ResearchProject', '@id': SITE + 'recherche.html#recherche', name: 'Le village et la machine',
  alternateName: 'Parentalité et intelligence artificielle',
  description: 'Recherche sur ce que le recours à l’IA générative, par les parents comme par les professionnels, change à la relation de soin et d’accompagnement autour du jeune enfant.',
  url: SITE + 'recherche.html', foundingDate: '2025', parentOrganization: { '@id': ORG }, member: personRefs,
  keywords: 'intelligence artificielle générative, parentalité, périnatalité, petite enfance, accompagnement, violences éducatives ordinaires',
  subjectOf: {
    '@type': 'DigitalDocument', name: 'Le village et la machine. Projet associatif de Tisselia Social Lab, 2027-2029',
    url: SITE + DOC, encodingFormat: 'application/pdf', inLanguage: 'fr-FR', publisher: { '@id': ORG },
  },
};

// Les textes parus, décrits aux moteurs de recherche sur la page des publications.
const VLH = 'https://verslehaut.org/wp-content/uploads/2026/12/Grandir-a-lere-de-lIA.pdf';
const NOTE = 'https://verslehaut.org/wp-content/uploads/2026/12/p.1-40-VLH-Plaidoyer-IA-Web.pdf';
const writings = [{
  '@type': 'ScholarlyArticle', '@id': SITE + 'publications.html#refsicom',
  headline: 'Ce que mesurent les politiques d’inclusion numérique',
  alternativeHeadline: 'Des moyens distribués aux libertés réelles : proposition d’une méthode d’évaluation par les capabilités',
  author: [{ '@id': people.david['@id'] }, { '@id': people.alyse['@id'] }],
  datePublished: '2026-12', inLanguage: 'fr-FR', url: 'https://refsicom.org/1735',
  isPartOf: {
    '@type': 'PublicationIssue', issueNumber: '19',
    isPartOf: { '@type': 'Periodical', name: 'REFSICOM, Recherches Francophones en Sciences de l’Information et de la Communication' },
  },
}, {
  '@type': 'Article', '@id': SITE + 'publications.html#injep',
  headline: '« Les jeunes n’arrivent plus avec une question, ils arrivent avec une réponse »',
  alternativeHeadline: 'Ce que l’IA générative révèle de l’accompagnement en Information Jeunesse',
  author: [{ '@type': 'Person', name: 'Pierre Khattou' }, { '@id': people.david['@id'] }],
  datePublished: '2026-12', inLanguage: 'fr-FR', url: 'https://injep.fr/publication/accompagner-les-jeunes-a-ladolescence/',
  isPartOf: {
    '@type': 'PublicationIssue', name: 'Accompagner les jeunes à l’adolescence',
    isPartOf: { '@type': 'Periodical', name: 'Les Cahiers de l’action', publisher: { '@type': 'Organization', name: 'INJEP', url: 'https://injep.fr/' } },
  },
}, {
  '@type': 'Article', '@id': SITE + 'publications.html#nouveau-tiers',
  headline: 'Papa, maman et ChatGPT : un nouveau tiers dans la famille ?',
  alternativeHeadline: 'Liens, confiance et dette relationnelle chez les jeunes parents', author: personRefs,
  datePublished: '2026-12', inLanguage: 'fr-FR', pagination: '27-33', url: NOTE + '#page=27',
  isPartOf: {
    '@type': 'Report', name: 'IA et parentalité. Bientôt un parent de plus ?', datePublished: '2026-12', url: NOTE,
    publisher: [{ '@type': 'Organization', name: 'VersLeHaut', url: 'https://verslehaut.org/' }, { '@type': 'Organization', name: 'Fondation pour l’Enfance' }],
  },
}, {
  '@type': 'Article', '@id': SITE + 'publications.html#relation-educative',
  headline: 'Ce que l’IA fait à la relation éducative', author: personRefs,
  datePublished: '2026-11', inLanguage: 'fr-FR', pagination: '78-80', url: VLH + '#page=78',
  isPartOf: {
    '@type': 'Report', name: 'Grandir à l’ère de l’IA. Quelles perspectives pour notre projet éducatif ?',
    datePublished: '2026-11', url: VLH, publisher: { '@type': 'Organization', name: 'VersLeHaut', url: 'https://verslehaut.org/' },
  },
}];

function jsonld(meta, url) {
  if (meta.noindex || meta.redirect) return '';
  const kind = { home: 'WebPage', research: 'WebPage', about: 'AboutPage', publications: 'CollectionPage', contact: 'ContactPage' }[meta.type] || 'WebPage';
  const page = {
    '@type': kind, '@id': url + '#page', url, name: meta.title, description: meta.description, inLanguage: 'fr-FR',
    isPartOf: { '@id': WEBSITE }, about: { '@id': meta.type === 'research' ? project['@id'] : ORG },
    primaryImageOfPage: { '@type': 'ImageObject', url: SITE + 'assets/img/' + (meta.og_image || 'partage.png'), width: 1200, height: 630 },
    dateModified: TODAY,
  };
  const graph = [meta.type === 'home' || meta.type === 'about' ? orgFull : orgShort, website, page];
  if (meta.type === 'home' || meta.type === 'about') graph.push(people.alyse, people.david);
  if (meta.type === 'research') graph.push(project, people.alyse, people.david);
  if (meta.type === 'publications') graph.push(...writings, people.alyse, people.david);
  if (meta.type !== 'home') {
    page.breadcrumb = { '@id': url + '#fil' };
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#fil', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE },
      { '@type': 'ListItem', position: 2, name: meta.crumb, item: url },
    ] });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `\n<script type="application/ld+json">${json}</script>`;
}

const pagesDir = join(here, 'pages');
const report = [];
const sitemap = [];
// Une source dont le nom commence par « _ » est une page d'essai : elle n'est construite qu'avec ESSAI=1.
for (const file of readdirSync(pagesDir).filter((f) => f.endsWith('.html') && (process.env.ESSAI ? f.startsWith('_') : !f.startsWith('_'))).sort()) {
  const raw = readFileSync(join(pagesDir, file), 'utf8');
  const mm = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!mm) throw new Error('meta manquant : ' + file);
  const meta = JSON.parse(mm[1]);
  const path = meta.path === 'index.html' ? '' : meta.path;
  const url = SITE + path;
  let content = raw.slice(mm[0].length);
  content = content.replace(/\{\{icon:(\w+)\}\}/g, (_, k) => { if (!icons[k]) throw new Error('icône inconnue ' + k); return icons[k]; });
  content = content.replace(/\{\{url\}\}/g, url).replace(/\{\{url_enc\}\}/g, encodeURIComponent(url));
  content = content.replace(/\{\{doc:url\}\}/g, DOC).replace(/\{\{doc:taille\}\}/g, docSize);
  content = expandTiles(expandMarks(content));
  content = typoHtml(content);
  const ogImage = meta.og_image || 'partage.png';
  const ogAlt = meta.og_image_alt || 'Tisselia Social Lab, association de recherche. Ce que l’IA fait aux relations d’accompagnement.';
  // Une ancienne adresse ne garde que sa redirection : pas de balises de partage, pas de données structurées.
  const social = meta.noindex || meta.redirect ? '' : `
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tisselia Social Lab">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${attr(meta.og_title || meta.title)}">
<meta property="og:description" content="${attr(meta.og_description || meta.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/img/${ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(meta.og_title || meta.title)}">
<meta name="twitter:description" content="${attr(meta.og_description || meta.description)}">
<meta name="twitter:image" content="${SITE}assets/img/${ogImage}">
<meta name="twitter:image:alt" content="${attr(ogAlt)}">`;
  let html = layout
    .replace(/\{\{title\}\}/g, attr(meta.title))
    .replace(/\{\{description\}\}/g, attr(meta.description))
    .replace(/\{\{robots\}\}/g, meta.noindex ? 'noindex' : meta.redirect ? 'follow' : 'index, follow, max-image-preview:large, max-snippet:-1')
    // Une page qui a déménagé renvoie vers sa nouvelle adresse, en gardant la section demandée (#…).
    // Google lit cette redirection immédiate comme une redirection permanente. Pas de noindex ici : mêlé à la balise
    // canonique, il brouillerait le choix de l'adresse de référence.
    .replace(/\{\{redirect\}\}/g, meta.redirect ? `\n<link rel="canonical" href="${SITE}">\n<meta http-equiv="refresh" content="0; url=${meta.redirect}">\n<script>location.replace('${meta.redirect}' + location.hash);</script>` : '')
    .replace(/\{\{social\}\}/g, social)
    .replace(/\{\{jsonld\}\}/g, () => jsonld(meta, url))
    .replace(/\{\{v:(css|js)\}\}/g, (_, k) => versions[k])
    .replace(/\{\{icon:(\w+)\}\}/g, (_, k) => icons[k]);
  html = expandTiles(expandMarks(html));
  // Lien courant dans la navigation
  for (const key of ['recherche', 'association', 'publications', 'contact']) {
    html = html.replace(new RegExp('\\{\\{cur:' + key + '\\}\\}', 'g'), meta.nav === key ? ' aria-current="page"' : '');
  }
  // Typographie du gabarit (hors contenu déjà traité)
  const [before, after] = html.split('{{content}}');
  html = typoHtml(before) + content + typoHtml(after);
  // L'accueil a une seule adresse, la racine du site.
  html = html.replace(/href="index\.html(#[\w-]+)?"/g, (_, h) => 'href="./' + (h || '') + '"');
  if (meta.absolute) {
    // La page 404 est servie à n'importe quelle profondeur : chemins depuis la racine du site.
    html = html
      .replace(/(href|src)="assets\//g, '$1="/assets/')
      .replace(/href="(favicon\.ico|site\.webmanifest)"/g, 'href="/$1"')
      .replace(/href="\.\/(#[\w-]+)?"/g, (_, h) => 'href="/' + (h || '') + '"')
      .replace(/href="((?:recherche|association|publications|contact|mentions-legales)\.html(?:#[\w-]+)?)"/g, 'href="/$1"');
  }
  writeFileSync(join(OUT, meta.path), html);
  if (!meta.noindex && !meta.redirect && !process.env.ESSAI) sitemap.push(`  <url><loc>${url}</loc><lastmod>${TODAY}</lastmod></url>`);
  const dashes = (html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').match(/[—–]/g) || []).length;
  report.push(`${meta.path}  ${(html.length / 1024).toFixed(1)} Ko  titre:${meta.title.length}  description:${meta.description.length}  tirets:${dashes}`);
}
if (sitemap.length) {
  // L'accueil d'abord, puis les pages dans l'ordre du menu.
  const order = ['', 'recherche.html', 'publications.html', 'contact.html', 'mentions-legales.html'];
  sitemap.sort((a, b) => order.findIndex((p) => a.includes(`<loc>${SITE}${p}</loc>`)) - order.findIndex((p) => b.includes(`<loc>${SITE}${p}</loc>`)));
  sitemap.push(`  <url><loc>${SITE}${DOC}</loc><lastmod>${TODAY}</lastmod></url>`);
  writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join('\n')}\n</urlset>\n`);
}
console.log(report.join('\n'));
