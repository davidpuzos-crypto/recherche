// Les illustrations du site : tuiles, scènes, murs de tuiles, grilles de points.
// Le cercle figure une personne, le carré la machine. Les couleurs viennent de la feuille de style.
// Les classes « m-… » désignent les parties qui bougent quand les animations sont actives.
const k = (n) => ` style="--k:${n}"`;
const go = (x1, y1, x2, y2, extra = '') => ` style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px${extra}"`;

const dots = [20, 40, 60, 80].flatMap((y) => [20, 40, 60, 80].map((x) => `<circle class="t-fg" cx="${x}" cy="${y}" r="6"/>`)).join('')
  + '<circle class="t-ac m-hop" cx="60" cy="40" r="8.5"/>';

export const tiles = {
  parent: '<circle class="t-fg" cx="50" cy="50" r="38"/><g class="m-orbit"><circle class="t-ac" cx="62" cy="61" r="14"/></g>',
  machine: `<rect class="t-fg" x="18" y="18" width="64" height="64"/><g class="t-bg"><rect class="m-type"${k(0)} x="30" y="32" width="40" height="7"/><rect class="m-type"${k(1)} x="30" y="46.5" width="28" height="7"/><rect class="m-type"${k(2)} x="30" y="61" width="17" height="7"/></g><rect class="t-ac m-blink" x="52" y="61" width="7" height="7"/>`,
  relation: `<rect class="t-fg" x="27" y="46.5" width="46" height="7"/><circle class="t-fg" cx="27" cy="50" r="17"/><circle class="t-bg" cx="73" cy="50" r="17"/><circle class="t-fg-s" cx="73" cy="50" r="13.5" stroke-width="7"/><circle class="t-ac m-only m-go"${go(27, 50, 73, 50)} r="5.5"/>`,
  tiers: `<path class="t-fg-s" stroke-width="5" d="M27 71h46M27 71l23-41M73 71L50 30"/><rect class="t-ac" x="36" y="13" width="28" height="28"/><circle class="t-fg" cx="27" cy="71" r="15"/><circle class="t-bg" cx="73" cy="71" r="15"/><circle class="t-fg-s" cx="73" cy="71" r="12.5" stroke-width="5"/><circle class="t-bg m-only m-go"${go(27, 71, 50, 30)} r="4.5"/>`,
  nuit: `<g class="m-sway"><circle class="t-ac" cx="45" cy="53" r="28"/><circle class="t-bg" cx="58" cy="42" r="25"/></g><circle class="t-fg m-twinkle"${k(0)} cx="77" cy="22" r="3"/><circle class="t-fg m-twinkle"${k(3)} cx="85" cy="61" r="2.5"/><circle class="t-fg m-twinkle"${k(5)} cx="68" cy="81" r="3"/>`,
  voix: '<path class="t-fg m-part-l" d="M45 18a32 32 0 0 0 0 64z"/><path class="t-ac m-part-r" d="M55 18a32 32 0 0 1 0 64z"/>',
  ondes: `<path class="t-fg-s m-wave"${k(0)} stroke-width="8" d="M16 54a30 30 0 0 1 30 30"/><path class="t-fg-s m-wave"${k(1)} stroke-width="8" d="M16 32a52 52 0 0 1 52 52"/><path class="t-fg-s m-wave"${k(2)} stroke-width="8" d="M16 10a74 74 0 0 1 74 74"/><path class="t-ac" d="M16 70a14 14 0 0 1 14 14H16z"/>`,
  texte: `<g class="t-fg"><rect class="m-type"${k(0)} x="18" y="19" width="64" height="8"/><rect class="m-type"${k(1)} x="18" y="33" width="50" height="8"/><rect class="m-type"${k(2)} x="18" y="47" width="58" height="8"/><rect class="m-type"${k(3)} x="18" y="61" width="40" height="8"/></g><rect class="t-ac m-type"${k(4)} x="18" y="75" width="26" height="8"/>`,
  points: dots,
  regard: '<circle class="t-fg-s" cx="50" cy="50" r="32" stroke-width="10"/><circle class="t-ac m-look" cx="50" cy="50" r="12"/>',
  etapes: `<g class="t-fg"><rect class="m-rise"${k(0)} x="18" y="58" width="18" height="24"/><rect class="m-rise"${k(1)} x="41" y="42" width="18" height="40"/></g><rect class="t-ac m-rise"${k(2)} x="64" y="20" width="18" height="62"/>`,
  partenariat: '<g class="m-breathe"><path class="t-ac" d="M50 29.2a24 24 0 0 1 0 41.6a24 24 0 0 1 0-41.6z"/><circle class="t-fg-s" cx="38" cy="50" r="24" stroke-width="6"/><circle class="t-fg-s" cx="62" cy="50" r="24" stroke-width="6"/></g>',
  enveloppe: '<g class="m-bob"><rect class="t-fg" x="16" y="27" width="68" height="46"/><path class="t-bg-s" stroke-width="5" d="M16 29l34 26 34-26"/></g>',
  guillemets: `<path class="t-fg-s m-nudge"${k(0)} stroke-width="9" d="M45 28L25 50l20 22"/><path class="t-ac-s m-nudge"${k(1)} stroke-width="9" d="M73 28L53 50l20 22"/>`,
  quart: '<g class="m-turn"><path class="t-fg" d="M0 100V16a84 84 0 0 1 84 84z"/></g>',
  quartbis: '<g class="m-turn"><path class="t-fg" d="M100 0v84A84 84 0 0 1 16 0z"/></g>',
  demi: '<path class="t-fg" d="M10 66a40 40 0 0 1 80 0z"/><rect class="t-ac" x="10" y="74" width="80" height="8"/>',
  damier: '<g class="m-turn"><path class="t-fg" d="M0 0h50v50H0zM50 50h50v50H50z"/></g>',
  cercle: '<circle class="t-fg m-breathe" cx="50" cy="50" r="38"/>',
  anneau: '<circle class="t-fg-s m-breathe" cx="50" cy="50" r="32" stroke-width="12"/>',
  carre: '<rect class="t-fg m-turn" x="20" y="20" width="60" height="60"/>',
  horloge: '<circle class="t-fg-s" cx="50" cy="50" r="33" stroke-width="8"/><path class="t-fg-s" stroke-width="7" d="M50 50h19"/><path class="t-fg-s m-tick" stroke-width="7" d="M50 50V29"/><circle class="t-ac" cx="50" cy="50" r="6.5"/>',
  bulles: `<g class="m-bob"${k(0)}><rect class="t-fg" x="14" y="16" width="52" height="34" rx="17"/><path class="t-fg" d="M26 45l-7 15 19-10z"/></g><g class="m-bob"${k(3)}><rect class="t-ac" x="36" y="54" width="50" height="30"/><path class="t-ac" d="M76 80l8 13-23-11z"/></g>`,
};

const svg = (body, size = 100) => `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true" focusable="false">${body}</svg>`;

// Décalage propre à chaque tuile, pour que deux figures identiques ne bougent pas ensemble.
let seed = 7;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const phase = () => `--t:-${(rnd() * 9).toFixed(1)}s`;

export const tile = (name, scheme, extra) => {
  if (!tiles[name]) throw new Error('tuile inconnue : ' + name);
  return `<span class="tile tile--${scheme}${extra ? ' tile--' + extra : ''}" style="${phase()}">${svg(tiles[name])}</span>`;
};

// La scène de l'accueil : une question (bulle ronde), une réponse qui s'écrit (bulle carrée), la nuit.
const conversation = () => `<span class="tile tile--ink scene scene--talk">${svg(
  `<g class="m-sway"><circle class="t-ac" cx="158" cy="40" r="21"/><circle class="t-bg" cx="168" cy="31" r="19"/></g>`
  + `<circle class="t-fg m-twinkle"${k(0)} cx="118" cy="22" r="2.6"/><circle class="t-fg m-twinkle"${k(3)} cx="188" cy="78" r="2.2"/><circle class="t-fg m-twinkle"${k(5)} cx="98" cy="46" r="2"/><circle class="t-fg m-twinkle"${k(2)} cx="26" cy="26" r="2.2"/>`
  + `<g class="talk-q"><rect class="t-fg" x="20" y="60" width="106" height="54" rx="27"/><path class="t-fg" d="M40 106l-13 25 32-17z"/><g class="t-bg"><rect class="talk-q1" x="42" y="76" width="62" height="8"/><rect class="talk-q2" x="42" y="92" width="38" height="8"/></g></g>`
  + `<g class="talk-a"><rect class="t-ac" x="76" y="126" width="106" height="54"/><path class="t-ac" d="M164 174l13 22-34-18z"/><g class="t-bg talk-dots"><circle cx="107" cy="153" r="6"/><circle cx="129" cy="153" r="6"/><circle cx="151" cy="153" r="6"/></g><g class="t-bg talk-lines"><rect x="94" y="140" width="70" height="8"/><rect x="94" y="156" width="48" height="8"/></g></g>`,
  200)}</span>`;
const scenes = { conversation };

// Une tuile à deux faces : elle se retourne au survol et, de temps à autre, toute seule.
const flip = (pair, i, axis) => {
  const [a, b] = pair.map((s) => s.split(':'));
  return `<span class="flip${axis ? ' flip--x' : ''}" style="--i:${i}"><span class="flip__in">${tile(a[0], a[1], 'face')}${tile(b[0], b[1], 'back')}</span></span>`;
};

// Les murs de tuiles. L'ordre suit le remplissage de la grille : sur grand écran colonne par colonne,
// sur petit écran rangée par rangée (seules les premières tuiles y sont affichées).
const walls = {
  accueil: { rows: 3, scene: 'conversation', tiles: [
    ['relation:paper', 'bulles:sun'], ['texte:pale', 'carre:sun'],
    ['cercle:sun', 'demi:pale'], ['points:paper', 'guillemets:pale'], ['parent:ink', 'quartbis:sun'],
    ['voix:paper', 'tiers:ink'], ['machine:ink', 'enveloppe:paper'], ['anneau:sun', 'partenariat:ink'],
    ['horloge:ink', 'nuit:ink'], ['etapes:pale', 'cercle:pale'], ['regard:paper', 'relation:ink'],
    ['quart:sun', 'points:ink'], ['ondes:ink', 'voix:paper'], ['damier:pale', 'texte:ink'],
  ] },
  recherche: { rows: 2, tiles: [
    ['parent:ink', 'relation:paper'], ['machine:paper', 'ondes:ink'], ['anneau:sun', 'bulles:ink'], ['nuit:ink', 'regard:paper'],
    ['points:paper', 'horloge:ink'], ['texte:pale', 'carre:sun'], ['tiers:ink', 'quart:paper'], ['cercle:sun', 'guillemets:ink'],
    ['etapes:pale', 'partenariat:ink'], ['voix:ink', 'damier:pale'],
  ] },
  association: { rows: 2, tiles: [
    ['regard:ink', 'carre:sun'], ['relation:paper', 'bulles:ink'], ['quart:sun', 'horloge:ink'], ['tiers:ink', 'anneau:pale'],
    ['voix:paper', 'machine:ink'], ['texte:pale', 'parent:ink'], ['partenariat:ink', 'damier:paper'], ['cercle:sun', 'nuit:ink'],
    ['etapes:pale', 'ondes:ink'], ['points:ink', 'quartbis:pale'],
  ] },
  publications: { rows: 2, tiles: [
    ['guillemets:ink', 'relation:paper'], ['texte:paper', 'horloge:ink'], ['cercle:sun', 'bulles:ink'], ['ondes:ink', 'parent:paper'],
    ['regard:paper', 'tiers:ink'], ['quartbis:pale', 'carre:sun'], ['machine:ink', 'voix:pale'], ['anneau:sun', 'quart:ink'],
    ['damier:pale', 'enveloppe:ink'], ['points:ink', 'demi:pale'],
  ] },
  contact: { rows: 2, tiles: [
    ['enveloppe:ink', 'texte:paper'], ['partenariat:paper', 'horloge:ink'], ['demi:sun', 'tiers:ink'], ['bulles:ink', 'cercle:sun'],
    ['relation:paper', 'machine:ink'], ['etapes:pale', 'parent:ink'], ['voix:ink', 'quart:paper'], ['anneau:sun', 'guillemets:ink'],
    ['points:pale', 'ondes:ink'], ['regard:ink', 'damier:pale'],
  ] },
};

const pauseButton = '<button class="motion-btn" type="button" data-motion-toggle data-state="on" hidden>'
  + '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="motion-btn__pause" d="M8 5v14M16 5v14"/><path class="motion-btn__play" d="M8 5l11 7-11 7z"/></svg>'
  + '<span data-motion-label>Mettre les animations en pause</span></button>';

export const wall = (name) => {
  const w = walls[name];
  if (!w) throw new Error('mur inconnu : ' + name);
  let i = 0;
  const first = w.scene ? `<span class="wall__scene" style="--i:0">${scenes[w.scene]()}</span>` : '';
  if (w.scene) i = 2;
  const rest = w.tiles.map((pair, n) => flip(pair, i + n, n % 3 === 1)).join('');
  return `<div class="wall-box">${pauseButton}<div class="wall wall--${w.rows}" aria-hidden="true">${first}${rest}</div></div>`;
};

// La grille de cent points d'un chiffre : n points allumés sur cent.
export const waffle = (n) => {
  const lit = Array.from({ length: n }, (_, j) => `<circle cx="${5 + 10 * (j % 10)}" cy="${5 + 10 * Math.floor(j / 10)}" r="3.1"/>`).join('');
  return `<span class="waffle" aria-hidden="true">${svg(lit)}</span>`;
};

// Un titre découpé en mots, pour qu'ils puissent apparaître l'un après l'autre.
export const words = (text) => text.split(' ').map((w, i) => `<span class="w"><span class="w__in" style="--i:${i}">${w}</span></span>`).join(' ');

// Le galon qui défile au-dessus du pied de page : la même suite de tuiles, deux fois.
export const frieze = (list) => {
  const set = list.map((s) => { const [n, sch] = s.split(':'); return tile(n, sch); }).join('');
  return `<div class="frieze" aria-hidden="true"><div class="frieze__track">${set}${set}</div></div>`;
};

export const expandTiles = (html) => html
  .replace(/\{\{mur:([\w-]+)\}\}/g, (_, n) => wall(n))
  .replace(/\{\{gaufre:(\d+)\}\}/g, (_, n) => waffle(+n))
  .replace(/\{\{mots:([^}]+)\}\}/g, (_, t) => words(t))
  .replace(/\{\{galon:([^}]+)\}\}/g, (_, l) => frieze(l.split(',')))
  .replace(/\{\{tuile:([\w-]+):([\w-]+)(?::([\w-]+))?\}\}/g, (_, n, sch, e) => tile(n, sch, e))
  .replace(/\{\{photo:([^|}]+)\|([^|}]*)\}\}/g, (_, src, alt) => `<span class="tile tile--paper tile--photo"><img src="${src}" alt="${alt}"></span>`);
