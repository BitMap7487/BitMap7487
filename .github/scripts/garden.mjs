import { readFileSync, writeFileSync } from 'node:fs';

const COL = {"l": "#b6f36a", "g": "#4f9a3f", "p": "#ff7a95", "o": "#d8914e", "c": "#eef6ef", "y": "#f2d45c", "w": "#8a7a4a", "W": "#5e5232", "t": "#6b5242", "m": "#3f8a3c", "r": "#ff7a95", "s": "#e8dcc8", "O": "#b0703a", "Y": "#f2d45c", "k": "#8a6a52", "h": "#7a6a43", "v": "#6a5a82", "x": "#15181c", "X": "#2a2f36"};
const SPR = {"sprout": ["l.l",".g.",".g."],"bud": ["..o..",".lol.","..g..","l.g..",".lg.l","..gl."],"flower": ["..PPP..",".PPyPP.","..PPP..","...g...","l..g...","ll.g.l.",".lgg.ll","...gl..","...g..."],"weed": ["w.....w",".w.w.w.","W.wWw.W",".WwWwW."],"bigweed": ["w...w...w",".w..w..w.","..w.W.w..","w.WwWwW.w",".WwWWWwW.","..WWwWW.."],"stalk": ["w.w",".h.",".h.","hh.",".h.",".hh",".h.",".h."],"wilt": [".WW....","WwW....",".Wh....","...h...","...h...","w..h...",".whh...","...h..."],"sun": [".YYY.","YOOOY","YOOOY",".YYY.","..g..","l.g..",".lg.l","..gl.","..g..","..g..","..g.."],"bush": ["..lll..",".llcll.","llllPll","lmlllml",".mmmmm."],"tulip": ["P.P.P","PPPPP",".PPP.","..g..","l.g..",".lg.l","..gl.","..g.."],"mush": [".rrrr.","rrcrrr","rrrrcr","..ss..","..ss.."],"pumpkin": ["...g...","..lg...",".oOoOo.","oOoOoOo","oOoOoOo",".oOoOo."],"pine": [".....Y.....",".....m.....","....mmm....","...mmrmm...","....mmm....","...mmmmm...","..mmYmmmm..","...mmmmm...","..mmmmmrm..",".mmmmmmmmm.","mmrmmmmYmmm",".....t.....",".....t....."],"crow": ["..xx..",".xXxo.","xxxx..",".xxxx.","..x.x."],"bird": [".kk.","kkko","rrk.",".kk."],"cat": ["O...O..","OO.OO..","OOOOO..","OxOxO..","OOrOO..",".OOO...","OOOOO..","OOOOO.O","OOOOOOO"],"duck": ["..cc..",".cxco.","..cc..","cccccc",".cccc."],"jack": ["...g...",".oOoOo.","oYoOoYo","oOoOoOo","oYYYYYo",".oOoOo."],"bat": ["v.....v","vv.v.vv",".vvvvv.","..v.v.."]};
const DOG = "<g class=\"wagA\"><path fill=\"#0f0a09\" d=\"M27 10h1v1h-1zM28 11h1v1h-1zM28 9h1v1h-1zM30 10h1v1h-1zM29 11h1v1h-1zM29 8h1v1h-1zM31 9h1v1h-1zM32 8h1v1h-1zM29 7h1v1h-1zM30 6h1v1h-1zM32 7h1v1h-1zM32 6h1v1h-1zM32 5h1v1h-1zM30 5h1v1h-1zM31 4h1v1h-1z\"/><path fill=\"#4a3b36\" d=\"M28 10h1v1h-1zM29 10h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM30 7h1v1h-1zM31 7h1v1h-1zM31 6h1v1h-1zM31 5h1v1h-1z\"/></g><g class=\"wagB\"><path fill=\"#0f0a09\" d=\"M27 10h1v1h-1zM28 11h1v1h-1zM28 9h1v1h-1zM30 10h1v1h-1zM29 11h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM32 9h1v1h-1zM31 10h1v1h-1zM31 7h1v1h-1zM33 8h1v1h-1zM33 7h1v1h-1zM32 6h1v1h-1z\"/><path fill=\"#4a3b36\" d=\"M28 10h1v1h-1zM29 10h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM31 9h1v1h-1zM31 8h1v1h-1zM32 8h1v1h-1zM32 7h1v1h-1z\"/></g><path fill=\"#0f0a09\" d=\"M14 14h1v1h-1zM17 14h1v1h-1zM14 15h1v1h-1zM17 15h1v1h-1zM14 16h1v1h-1zM15 17h1v1h-1zM17 16h1v1h-1zM16 17h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM26 14h1v1h-1zM29 14h1v1h-1zM28 13h1v1h-1zM26 15h1v1h-1zM29 15h1v1h-1zM26 16h1v1h-1zM27 17h1v1h-1zM29 16h1v1h-1zM28 17h1v1h-1zM27 14h1v1h-1zM5 2h1v1h-1zM6 1h1v1h-1zM7 1h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM11 2h1v1h-1zM10 1h1v1h-1zM4 3h1v1h-1zM3 4h1v1h-1zM1 5h1v1h-1zM2 4h1v1h-1zM1 6h1v1h-1zM2 7h1v1h-1zM3 8h1v1h-1zM6 8h1v1h-1zM7 9h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 9h1v1h-1zM27 8h1v1h-1zM7 10h1v1h-1zM30 10h1v1h-1zM29 9h1v1h-1zM7 11h1v1h-1zM8 12h1v1h-1zM30 11h1v1h-1zM29 12h1v1h-1zM9 13h1v1h-1zM10 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM10 15h1v1h-1zM9 16h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM13 17h1v1h-1zM22 15h1v1h-1zM21 16h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM24 17h1v1h-1zM25 17h1v1h-1zM10 2h1v1h-1zM9 3h1v1h-1zM8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM8 8h1v1h-1zM9 9h1v1h-1zM13 9h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM3 9h1v1h-1zM6 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM13 3h1v1h-1zM12 2h1v1h-1zM14 4h1v1h-1zM14 5h1v1h-1zM14 6h1v1h-1zM14 7h1v1h-1z\"/><path fill=\"#4a3b36\" d=\"M15 13h1v1h-1zM27 13h1v1h-1zM6 2h1v1h-1zM7 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM5 3h1v1h-1zM7 3h1v1h-1zM8 3h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM7 6h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM24 9h1v1h-1zM25 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM8 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM15 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM19 10h1v1h-1zM20 10h1v1h-1zM21 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM29 10h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM13 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM16 11h1v1h-1zM17 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM25 11h1v1h-1zM26 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM29 11h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM27 12h1v1h-1zM28 12h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM21 13h1v1h-1zM22 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM25 13h1v1h-1zM26 13h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1zM12 15h1v1h-1zM13 15h1v1h-1zM23 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM24 15h1v1h-1zM25 15h1v1h-1z\"/><path fill=\"#33282a\" d=\"M16 13h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM28 14h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM27 16h1v1h-1zM28 16h1v1h-1zM12 3h1v1h-1zM12 4h1v1h-1zM12 5h1v1h-1zM12 6h1v1h-1zM12 7h1v1h-1zM13 8h1v1h-1zM10 3h1v1h-1zM11 3h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM11 4h1v1h-1zM9 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM9 6h1v1h-1zM10 6h1v1h-1zM11 6h1v1h-1zM9 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM13 4h1v1h-1zM13 5h1v1h-1zM13 6h1v1h-1zM13 7h1v1h-1z\"/><path fill=\"#ff7a95\" d=\"M4 8h1v1h-1zM5 8h1v1h-1zM4 9h1v1h-1zM5 9h1v1h-1z\"/><path fill=\"#d8914e\" d=\"M6 3h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM3 7h1v1h-1zM4 7h1v1h-1zM5 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 11h1v1h-1zM9 11h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM10 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM11 15h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM12 16h1v1h-1zM13 16h1v1h-1zM23 15h1v1h-1zM22 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1z\"/><path fill=\"#ffffff\" d=\"M6 4h1v1h-1z\"/><path fill=\"#120b08\" d=\"M7 4h1v1h-1zM2 5h1v1h-1zM3 5h1v1h-1zM6 5h1v1h-1zM7 5h1v1h-1zM2 6h1v1h-1z\"/><path fill=\"#b6f36a\" d=\"M7 8h1v1h-1zM8 9h1v1h-1zM9 10h1v1h-1z\"/><g class=\"lids\"><path fill=\"#4a3b36\" d=\"M6 4h2v1h-2z\"/><path fill=\"#0f0a09\" d=\"M6 5h2v1h-2z\"/></g>";

// --- options: `node garden.mjs [--date YYYY-MM-DD] [--level 1-5] [--out file]` to preview a scene ---
const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};

const W = 705; // the card's inner width
const CH = 296; // the card's height
const GROUND = 214;
const NAMES = ['', 'wild', 'neglected', 'tidy', 'blooming', 'lush'];

// --- activity -------------------------------------------------------------------------------

async function activity() {
  const query = `{ user(login: "${process.env.GITHUB_REPOSITORY_OWNER}") {
    contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } }
    repositories(ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false, first: 100) { nodes { releases { totalCount } } } } }`;
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({ query }),
  });
  const user = (await response.json()).data?.user;
  const days = user?.contributionsCollection?.contributionCalendar?.weeks?.flatMap((w) => w.contributionDays) ?? [];
  if (!days.length) throw new Error(`No contribution data (HTTP ${response.status})`);
  const releases = (user.repositories?.nodes ?? []).reduce((sum, repo) => sum + (repo?.releases?.totalCount ?? 0), 0);
  return { counts: days.map((d) => d.contributionCount), releases };
}

// The level a day would have on its own: how many of the last 14 days had activity, or how long ago the last was.
function rawLevel(counts, i) {
  let active = 0;
  for (let j = Math.max(0, i - 13); j <= i; j++) if (counts[j] > 0) active++;
  if (active >= 8) return 5;
  if (active >= 4) return 4;
  if (active >= 1) return 3;
  let since = 0;
  while (i - since >= 0 && counts[i - since] === 0) since++;
  return i - since >= 0 && since <= 30 ? 2 : 1;
}

// Up at once, down one level a week at most, so a short break does not turn the garden wild.
function level(counts) {
  const start = Math.max(0, counts.length - 120);
  let current = rawLevel(counts, start);
  let held = start;
  for (let i = start + 1; i < counts.length; i++) {
    const raw = rawLevel(counts, i);
    if (raw >= current) {
      current = raw;
      held = i;
    } else if (i - held >= 7) {
      current = Math.max(raw, current - 1);
      held = i;
    }
  }
  return current;
}

function why(counts) {
  const last = counts.findLastIndex((n) => n > 0);
  const since = last < 0 ? -1 : counts.length - 1 - last;
  const when = since < 0 ? 'no activity this year' : since === 0 ? 'last activity today' : since === 1 ? 'last activity yesterday' : `last activity ${since} days ago`;
  const active = counts.slice(-14).filter((n) => n > 0).length;
  return active ? `${when} · ${active} active day${active === 1 ? '' : 's'} in the last 2 weeks` : when;
}

// --- seasons --------------------------------------------------------------------------------

const SEASONS = {
  spring: { sky: '#1d3320', grass: '#3f8a3c', canopy: ['#ffb3c4', '#ff7a95', '#b8516a'], particle: 'petal',
    plants: [['tulip', 4, 'p'], ['bud', 4, 'p'], ['tulip', 4, 'c'], ['flower', 3, 'p']] },
  summer: { sky: '#2e3a16', grass: '#4f9a3f', canopy: ['#b6f36a', '#4f9a3f', '#2f6b34'], particle: 'firefly',
    plants: [['sun', 5, 'p'], ['flower', 4, 'o'], ['bush', 4, 'p'], ['flower', 4, 'y']] },
  autumn: { sky: '#3a2814', grass: '#8a6a3a', canopy: ['#f2b45c', '#d8914e', '#a4582f'], particle: 'leaf',
    plants: [['pumpkin', 4, 'p'], ['mush', 4, 'p'], ['flower', 4, 'o'], ['bush', 4, 'p']] },
  winter: { sky: '#1c2a3a', grass: '#dfe8e2', canopy: null, particle: 'snow',
    plants: [['sprout', 4, 'p'], ['bud', 4, 'c'], ['sprout', 4, 'p'], ['flower', 3, 'c']] },
};

// The season and any special month, from the date in the Netherlands.
function season(date) {
  const month = Number(new Intl.DateTimeFormat('en', { month: 'numeric', timeZone: 'Europe/Amsterdam' }).format(date));
  if (month === 10) return { name: 'autumn', special: 'october', label: 'october · spooky season' };
  if (month === 12) return { name: 'winter', special: 'december', label: 'december · holiday lights' };
  const name = month <= 2 ? 'winter' : month <= 5 ? 'spring' : month <= 8 ? 'summer' : month <= 11 ? 'autumn' : 'winter';
  return { name, special: null, label: name };
}

// --- drawing --------------------------------------------------------------------------------

function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const between = (rnd, a, b) => a + Math.floor(rnd() * (b - a));
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra}/>`;

function sprite(name, x, y, p, petal = 'p', skip = '') {
  const paths = {};
  SPR[name].forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch === '.' || skip.includes(ch)) return;
    const color = ch === 'P' ? COL[petal] : COL[ch];
    (paths[color] ??= []).push(`M${x + i * p} ${y + j * p}h${p}v${p}h-${p}z`);
  }));
  return Object.entries(paths).map(([color, d]) => `<path fill="${color}" d="${d.join('')}"/>`).join('');
}
const tall = (name, p) => SPR[name].length * p;
const wide = (name, p) => SPR[name][0].length * p;

function onGround(name, x, p, petal = 'p', sway = false) {
  const art = sprite(name, x, GROUND + 2 - tall(name, p), p, petal);
  return sway ? `<g class="sway" style="animation-delay:-${((x % 7) * 0.4).toFixed(1)}s">${art}</g>` : art;
}

// A pine for a release: lit (blinking lights) or dark.
function pine(x, p, lit) {
  const top = GROUND + 2 - tall('pine', p);
  let lights = '';
  if (lit) {
    SPR.pine.forEach((row, j) => [...row].forEach((ch, i) => {
      if ('rY'.includes(ch)) lights += rect(x + i * p, top + j * p, p, p, COL[ch], ` class="tw" style="animation-delay:-${(((i + j) % 4) * 0.4).toFixed(1)}s"`);
    }));
  }
  return sprite('pine', x, top, p, 'p', 'rY') + SPR.pine.flatMap((row, j) => [...row].map((ch, i) => ('rY'.includes(ch) && !lit ? rect(x + i * p, top + j * p, p, p, COL.m) : ''))).join('') + lights;
}

function blob(cx, cy, radius, p, seed, [light, mid, dark], keep = 1) {
  const rnd = random(seed);
  const n = Math.floor(radius / p) + 1;
  let s = '';
  for (let j = -n; j <= n; j++) {
    for (let i = -n; i <= n; i++) {
      if (Math.hypot(i * p, j * p * 1.15) > radius - rnd() * p * 1.5 || rnd() > keep) continue;
      const shade = (i + j) / (2 * n);
      s += rect(cx + i * p, cy + j * p, p, p, shade < -0.25 && rnd() > 0.2 ? light : shade > 0.3 ? dark : mid);
    }
  }
  return s;
}

function stars(n, seed) {
  const rnd = random(seed);
  let s = '';
  for (let k = 0; k < n; k++) s += rect(between(rnd, 8, W - 8), between(rnd, 8, 130), 2, 2, '#eef6ef', ` opacity="${pick(rnd, ['.25', '.4', '.6'])}"`);
  return s;
}

function cloud(x, y, width, seed, dark) {
  const colors = dark ? ['#2e3530', '#252c27', '#1c221e'] : ['#232a25', '#1d231f', '#171c18'];
  let s = '';
  for (let k = 0; k < Math.floor(width / 36); k++) s += blob(x + k * 34, y + (k % 2) * 4, 22 + (k % 3) * 4, 4, seed + k, colors);
  return s;
}

function sky(lvl, sea) {
  const base = lvl > 2 ? ['#0b100c', '#0d140f', '#101912', '#121d15'] : ['#0d100e', '#111511', '#141914', '#171c17'];
  let s = rect(0, 0, W, CH, base[3]) + base.map((c, k) => rect(0, k * 52, W, 52, c)).join('');
  const tint = lvl > 1 ? SEASONS[sea.name].sky : '#2a312c';
  s += `<defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tint}" stop-opacity="0"/><stop offset="1" stop-color="${tint}" stop-opacity=".9"/></linearGradient></defs>`;
  s += rect(0, 84, W, GROUND - 84, 'url(#hz)');
  if (lvl === 1) return s + cloud(40, 40, 220, 1, true) + cloud(330, 26, 240, 9, true) + cloud(580, 50, 120, 17, true) + rect(0, 0, W, GROUND, '#eef6ef', ' class="flash"');
  if (lvl === 2) return s + stars(10, 21) + cloud(60, 40, 170, 3) + cloud(420, 34, 200, 11);
  s += stars(14 + lvl * 8, 21);
  s += sea.special === 'october'
    ? `<circle cx="650" cy="40" r="20" fill="#f2b45c" opacity=".2"/><circle cx="650" cy="40" r="14" fill="#f2b45c"/>`
    : `<circle cx="650" cy="38" r="15" fill="#eef6ef"/><circle cx="658" cy="32" r="14" fill="#0b100c"/>`;
  if (lvl === 5) {
    [[50, '#b6f36a'], [68, '#5fd3b0'], [84, '#7fd3e6']].forEach(([y0, color], band) => {
      s += `<g class="aurora" style="animation-delay:-${(band * 2.3).toFixed(1)}s">`;
      for (let x = 260; x < 600; x += 8) s += rect(x, Math.round(y0 + 14 * Math.sin(x / 70 + band)), 8, 18 - band * 4, color, ' opacity=".35"');
      s += '</g>';
    });
    s += rect(520, 24, 10, 2, '#eef6ef', ' class="star"');
  }
  return s;
}

function backgroundTree(x, lvl, sea) {
  let s = '';
  for (let y = GROUND - 110; y < GROUND - 16; y += 4) s += rect(x - 8, y, 16, 4, '#4a3b36');
  s += rect(x - 30, GROUND - 90, 24, 4, '#4a3b36') + rect(x + 8, GROUND - 104, 26, 4, '#4a3b36');
  const canopy = SEASONS[sea.name].canopy;
  if (lvl === 1 || !canopy) {
    return sea.name === 'winter' ? s + rect(x - 30, GROUND - 94, 24, 4, '#dfe8e2') + rect(x + 8, GROUND - 108, 26, 4, '#dfe8e2') : s;
  }
  return s + blob(x, GROUND - 130, 50, 4, 77, lvl === 2 ? ['#8a9a4a', '#5e6b3a', '#3a4a2a'] : canopy, lvl === 2 ? 0.85 : 1);
}

function fence(lvl, snowy) {
  const rnd = random(lvl);
  const cap = snowy ? '#dfe8e2' : '#5a4636';
  let s = '';
  for (let k = 0, x = 8; x < W - 8; k++, x += 32) {
    if (lvl === 1 && k % 3 === 1) {
      s += rect(x, GROUND - 8, 20, 8, '#3a2e28');
      continue;
    }
    if (lvl === 2 && (k === 16 || k === 17)) continue;
    const h = 40 - (lvl === 1 ? pick(rnd, [0, 8, 14]) : 0);
    s += rect(x, GROUND - h, 8, h, '#4a3b36') + rect(x, GROUND - h - 4, 8, 4, cap);
  }
  if (lvl === 1) {
    for (let x = 0; x < W; x += 96) s += rect(x, GROUND - 16, pick(rnd, [30, 44, 60]), 4, '#5a4636');
  } else if (lvl === 2) {
    s += rect(0, GROUND - 30, 520, 4, '#5a4636') + rect(584, GROUND - 30, W - 584, 4, '#5a4636') + rect(0, GROUND - 16, W, 4, '#5a4636');
  } else {
    s += rect(0, GROUND - 30, W, 4, '#5a4636') + rect(0, GROUND - 16, W, 4, '#5a4636');
  }
  return s;
}

function home(kx, lvl, sea) {
  const g = GROUND;
  let s = '';
  if (lvl === 5) {
    s += rect(kx + 84, g - 118, 12, 26, '#5a4636');
    for (let k = 0; k < 3; k++) s += rect(kx + 86, g - 124, 8, 8, '#97a89c', ` class="smoke" style="animation-delay:-${(k * 1.3).toFixed(1)}s"`);
  }
  for (let r = 0; r < 10; r++) {
    const w = 4 + r * 2;
    let color = r < 2 && sea.name === 'winter' ? '#dfe8e2' : r % 3 ? '#a44a3f' : '#8a3a32';
    if (lvl === 2 && r >= 3 && r <= 6) color = '#4a5a6a';
    s += rect(kx + ((30 - w) / 2) * 4, g - 104 + r * 4, w * 4, 4, color);
  }
  if (lvl === 1) for (const [hx, hy] of [[54, 92], [66, 88], [90, 80], [98, 84], [78, 72]]) s += rect(kx + hx, g - hy, 8, 4, '#0d100e');
  s += rect(kx + 8, g - 64, 104, 64, lvl === 1 ? '#5e4a3c' : lvl === 2 ? '#7a5e4a' : '#8a6a52');
  for (let r = 0; r < 3; r++) s += rect(kx + 8, g - 52 + r * 16, 104, 2, '#5a4636');
  if (lvl === 2) s += rect(kx + 86, g - 40, 18, 14, '#a08a6a') + rect(kx + 88, g - 38, 2, 2, '#4a3b36') + rect(kx + 100, g - 30, 2, 2, '#4a3b36');
  s += rect(kx + 40, g - 44, 40, 44, '#1a1410') + rect(kx + 44, g - 48, 32, 4, '#1a1410');
  const sign = `${rect(kx + 30, g - 62, 60, 12, lvl === 1 ? '#3a2e28' : '#4a3b36')}<text x="${kx + 60}" y="${g - 53}" font-size="9" font-weight="700" fill="${lvl === 1 ? '#6f8274' : lvl === 2 ? '#97a89c' : '#eef6ef'}" text-anchor="middle">SLINKY</text>`;
  s += lvl === 1 ? `<g transform="rotate(-12 ${kx + 60} ${g - 56})">${sign}</g>` : sign;
  if (lvl === 5) {
    s += rect(kx + 52, g - 88, 16, 12, '#f2d45c') + rect(kx + 59, g - 88, 2, 12, '#a44a3f');
    s += rect(kx + 14, g - 24, 20, 6, '#5a4636') + rect(kx + 86, g - 24, 20, 6, '#5a4636');
    ['#ff7a95', '#f2d45c', '#eef6ef', '#ff7a95'].forEach((c, i) => {
      s += rect(kx + 15 + (i % 2) * 10, g - 28, 4, 4, c) + rect(kx + 87 + (i % 2) * 10, g - 28, 4, 4, c);
    });
    s += rect(kx + 42, g - 2, 36, 2, '#b6f36a');
  }
  if (lvl >= 4) {
    s += `<circle cx="${kx + 122}" cy="${g - 58}" r="14" fill="#f2d45c" opacity=".18"/>`;
    s += rect(kx + 118, g - 64, 8, 10, '#f2d45c') + rect(kx + 120, g - 68, 4, 4, '#4a3b36') + rect(kx + 121, g - 54, 2, 54, '#4a3b36');
    s += rect(kx - 24, g - 30, 4, 30, '#4a3b36') + rect(kx - 32, g - 40, 20, 12, '#7fd3e6') + rect(kx - 12, g - 44, 2, 10, '#ff7a95');
  }
  if (sea.special === 'december' && lvl >= 3) {
    for (let i = 0; i < 9; i++) s += rect(kx + 14 + i * 12, g - 66 + (i % 2) * 3, 4, 4, ['#ff7a95', '#f2d45c', '#b6f36a'][i % 3], ` class="tw" style="animation-delay:-${(i * 0.3).toFixed(1)}s"`);
  }
  s += rect(kx + 122, g - 8, 20, 8, lvl >= 3 ? '#b6f36a' : '#5e6b60') + rect(kx + 124, g - 10, 16, 2, '#4a3b36');
  return s;
}

function pond(x, lvl, frozen) {
  const water = frozen ? '#a8c8d8' : '#1d3a4a';
  let s = rect(x, GROUND - 2, 120, 10, water) + rect(x + 8, GROUND + 8, 104, 6, water);
  s += rect(x + 20, GROUND + 2, 24, 2, '#7fd3e6', ' opacity=".6"') + rect(x + 70, GROUND + 9, 16, 2, '#7fd3e6', ' opacity=".5"');
  s += rect(x - 6, GROUND - 6, 8, 6, '#6f8274') + rect(x + 118, GROUND - 4, 10, 6, '#6f8274');
  if (lvl === 5 && !frozen) s += `<g class="paddle">${sprite('duck', x + 30, GROUND - 16, 3)}</g>`;
  return s;
}

const POND = 470;

function garden(lvl, sea, taken) {
  const free = (x, w) => taken.every(([a, b]) => x + w <= a || x >= b);
  const rnd = random(lvl * 7);
  let s = '';
  if (lvl === 1) {
    for (let x = 250; x < W - 40; x += 34) {
      const wx = x + between(rnd, -6, 6);
      if (free(wx, 36)) s += onGround('bigweed', wx, 4);
      if (rnd() < 0.5 && free(x + 18, 12)) s += onGround('stalk', x + 18, 4);
    }
    return s;
  }
  if (lvl === 2) {
    for (const x of [262, 318, 486, 546, 604, 664]) if (free(x, 28)) s += onGround('weed', x, 4);
    for (const x of [290, 516, 634]) if (free(x, 28)) s += onGround('wilt', x, 4);
    return s;
  }
  const spots = lvl >= 4 ? [300, 334, 604, 636, 668] : [300, 340, 486, 526, 566, 606, 646];
  spots.filter((x) => free(x, 26)).forEach((x, k) => {
    let [name, p, petal] = SEASONS[sea.name].plants[k % 4];
    if (lvl === 3) [name, p, petal] = k % 2 ? ['sprout', 4, 'p'] : ['bud', 4, SEASONS[sea.name].plants[0][2]];
    s += onGround(name, x, p, petal, true);
  });
  return s;
}

function particles(kind, n, seed) {
  const rnd = random(seed);
  let s = '';
  for (let k = 0; k < n; k++) {
    const x = between(rnd, 10, W - 4);
    const y = between(rnd, -30, GROUND - 20);
    const timing = `animation-duration:${(6 + rnd() * 6).toFixed(1)}s;animation-delay:-${(rnd() * 12).toFixed(1)}s`;
    if (kind === 'snow') s += rect(x, y, 3, 3, '#dfe8e2', ` opacity=".7" class="fall" style="${timing}"`);
    else if (kind === 'petal') s += rect(x, y, 4, 3, '#ffb3c4', ` class="drift" style="${timing}"`);
    else if (kind === 'leaf') s += rect(x, y, 4, 4, pick(rnd, ['#d8914e', '#f2b45c', '#a4582f']), ` class="drift" style="${timing}"`);
    else if (kind === 'firefly' && y > 80) s += rect(x, y, 3, 3, '#b6f36a', ` class="tw" style="animation-delay:-${(rnd() * 2).toFixed(1)}s"`);
    else if (kind === 'rain') s += rect(x, y, 2, 10, '#6f8a9a', ` opacity=".6" class="rain" style="animation-delay:-${(rnd() * 0.7).toFixed(2)}s"`);
  }
  return s;
}

const dog = (x, y, scale) => `<g transform="translate(${x} ${y}) scale(${scale})">${DOG}</g>`;

function scene(lvl, sea, releases, reason) {
  const kx = 44;
  const winter = sea.name === 'winter';
  let s = sky(lvl, sea);
  s += `<text x="24" y="30" font-size="12" fill="#97a89c">Slinky's garden · ${reason}</text>`;
  s += backgroundTree(560, lvl, sea);
  s += fence(lvl, winter);
  s += home(kx, lvl, sea);
  s += rect(0, GROUND, W, CH - GROUND, '#1a1410') + rect(0, GROUND, W, 6, lvl > 1 ? SEASONS[sea.name].grass : '#3a3a2a');
  if (winter) {
    const rnd = random(5);
    for (let x = 0; x < W; x += 8) s += rect(x, GROUND - pick(rnd, [0, 0, 4]), 8, 8 + pick(rnd, [0, 4]), '#dfe8e2');
  }
  if (sea.name === 'autumn' && lvl >= 2) {
    const rnd = random(6);
    for (let k = 0; k < 34; k++) s += rect(between(rnd, 4, W - 8), GROUND - 2, 4, 2, pick(rnd, ['#d8914e', '#a4582f', '#f2b45c']));
  }
  const taken = [[kx - 40, 296]];
  if (lvl >= 4) {
    s += pond(POND, lvl, winter);
    taken.push([POND - 10, POND + 130]);
  }
  // A pine for each release, up to three. The newest is the biggest.
  const pines = [[400, 6], [366, 4], [340, 3]].slice(0, Math.min(releases, 3)).reverse();
  for (const [x, p] of pines) {
    s += pine(x, p, lvl >= 3 && sea.special === 'december');
    taken.push([x - 4, x + wide('pine', p) + 4]);
  }
  if (sea.special === 'december' && lvl >= 3 && releases > 0) {
    s += rect(427, GROUND + 2 - 13 * 6 - 8, 12, 8, '#f2d45c', ' class="tw"');
    for (const [gx, size, color, ribbon] of [[386, 16, '#ff7a95', '#eef6ef'], [446, 14, '#7fd3e6', '#f2d45c'], [460, 10, '#b6f36a', '#ff7a95']]) {
      s += rect(gx, GROUND - size + 2, size, size, color) + rect(gx + Math.floor(size / 2) - 1, GROUND - size + 2, 3, size, ribbon);
    }
  }
  if (sea.special === 'october' && lvl >= 3) {
    for (const x of [300, 676]) {
      s += `<circle cx="${x + 10}" cy="${GROUND - 10}" r="18" fill="#f2b45c" opacity=".15"/>` + onGround('jack', x, 3);
      taken.push([x - 4, x + 26]);
    }
  }
  s += garden(lvl, sea, taken);
  if (lvl === 2) s += sprite('crow', 200, GROUND - 44 - 15, 3);
  if (lvl >= 3) s += sprite('bird', 488, GROUND - 44 - 12, 3);
  if (lvl >= 4) s += sprite('cat', 328, GROUND - 44 - 27, 3);
  if (sea.special === 'october') {
    [[260, 72], [340, 56], [390, 96]].forEach(([x, y], k) => {
      s += `<g class="bat" style="animation-delay:-${(k * 1.7).toFixed(1)}s">${sprite('bat', x, y, 3)}</g>`;
    });
  }
  if (lvl === 1) s += particles('rain', 60, 3);
  else if (lvl >= 3) s += particles(SEASONS[sea.name].particle, 14 + lvl * 5, 9);
  const slinky = dog(170, GROUND - 52, 3);
  if (lvl <= 2) s += `<g class="sleep">${slinky}</g><text x="182" y="${GROUND - 50}" font-size="12" font-weight="700" fill="#6f8274" class="zz">z</text>`;
  else if (lvl === 5) s += `<g class="hop">${slinky}</g><circle cx="288" cy="${GROUND - 6}" r="6" fill="#ff7a95"/>${rect(284, GROUND - 8, 8, 2, '#eef6ef')}`;
  else s += slinky;
  // The level meter.
  const y = CH - 34;
  s += `<text x="24" y="${y + 9}" font-size="11" fill="#97a89c">garden level</text>`;
  for (let i = 0; i < 5; i++) s += rect(122 + i * 14, y, 10, 10, i < lvl ? '#b6f36a' : '#2a332b');
  s += `<text x="200" y="${y + 9}" font-size="11" fill="#eef6ef">${NAMES[lvl]}</text>`;
  s += `<text x="${W - 20}" y="${y + 9}" font-size="11" fill="#6f8274" text-anchor="end">${sea.label}</text>`;
  return s;
}

// --- the image ------------------------------------------------------------------------------

// The pixel letters of the section titles: 5 by 7 dots, 4 px apart.
const GLYPHS = {
  G: ['.####', '#....', '#....', '#..##', '#...#', '#...#', '.###.'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
};
function title(text) {
  let d = '';
  [...text].forEach((ch, k) => GLYPHS[ch].forEach((row, j) => [...row].forEach((dot, i) => {
    if (dot === '#') d += `M${144 + (k * 6 + i) * 4} ${14 + j * 4}h3v3h-3z`;
  })));
  return `<path fill="#b6f36a" shape-rendering="crispEdges" d="${d}"/><path stroke="#2b3a2f" stroke-width="4" stroke-dasharray="8 8" d="M${144 + text.length * 24 + 12} 28H850"/>`;
}

const CSS = `.wagA{animation:wagA .5s step-end infinite}.wagB{opacity:0;animation:wagB .5s step-end infinite}.lids{opacity:0;animation:lids 3.7s step-end infinite}.sleep .lids{opacity:1;animation:none}
@keyframes wagA{0%{opacity:1}50%{opacity:0}}@keyframes wagB{0%{opacity:0}50%{opacity:1}}@keyframes lids{0%{opacity:0}92%{opacity:1}96%{opacity:0}}
.sway{animation:sway 3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.fall{animation:fall 10s linear infinite}@keyframes fall{from{transform:translateY(-30px)}to{transform:translateY(${CH + 30}px)}}
.drift{animation:drift 9s linear infinite}@keyframes drift{from{transform:translate(0,-40px)}to{transform:translate(-80px,${GROUND + 40}px)}}
.rain{animation:rain .7s linear infinite}@keyframes rain{from{transform:translate(0,-60px)}to{transform:translate(-30px,${GROUND + 40}px)}}
.tw{animation:tw 1.6s step-end infinite}@keyframes tw{50%{fill:#0b100c}}
.flash{opacity:0;animation:flash 6s step-end infinite}@keyframes flash{0%{opacity:0}61%{opacity:.18}62%{opacity:0}64%{opacity:.12}65%{opacity:0}}
.zz{animation:zz 3s ease-out infinite;opacity:0}@keyframes zz{0%{transform:translate(0,0);opacity:0}30%{opacity:1}100%{transform:translate(12px,-26px);opacity:0}}
.smoke{animation:smoke 4s ease-out infinite;opacity:0}@keyframes smoke{0%{transform:translate(0,0);opacity:0}20%{opacity:.6}100%{transform:translate(14px,-46px);opacity:0}}
.aurora{animation:aurora 7s ease-in-out infinite alternate}@keyframes aurora{from{opacity:.25;transform:translateX(0)}to{opacity:.6;transform:translateX(30px)}}
.star{animation:star 9s ease-in infinite;opacity:0}@keyframes star{0%,88%{opacity:0;transform:translate(0,0)}90%{opacity:1}96%{opacity:0;transform:translate(-140px,60px)}100%{opacity:0}}
.bat{animation:bat 6s ease-in-out infinite}@keyframes bat{0%,100%{transform:translate(0,0)}50%{transform:translate(-60px,20px)}}
.paddle{animation:paddle 6s ease-in-out infinite alternate}@keyframes paddle{to{transform:translateX(60px)}}
.hop{animation:hop 2.4s ease-out infinite}@keyframes hop{0%,54%,72%,100%{transform:translateY(0)}63%{transform:translateY(-14px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

function svg(lvl, sea, releases, reason) {
  const H = 54 + CH + 17;
  const label = `Slinky's garden: level ${lvl} of 5, ${NAMES[lvl]}, ${sea.label}`;
  const body = [[35, 5, '#0f0a09'], [40, 15, '#33282a'], [55, 25, '#4a3b36'], [80, 10, '#d8914e'], [90, 5, '#0f0a09']]
    .map(([x, w, fill]) => `<rect x="${x}" y="0" width="${w}" height="${H}" fill="${fill}" shape-rendering="crispEdges"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="850" height="${H}" viewBox="0 0 850 ${H}" font-family="'Cascadia Code','Cascadia Mono',ui-monospace,SFMono-Regular,Consolas,Menlo,monospace" role="img" aria-label="${label}"><style>${CSS}</style>`
    + `<rect x="0" y="0" width="850" height="${H}" fill="#0d1117"/>${body}${title('GARDEN')}`
    + `<defs><clipPath id="card"><rect x="0" y="0" width="${W}" height="${CH}" rx="14"/></clipPath></defs>`
    + `<g transform="translate(144.5 54.5)"><g clip-path="url(#card)" shape-rendering="crispEdges">${scene(lvl, sea, releases, reason)}</g>`
    + `<rect x="0" y="0" width="${W}" height="${CH}" rx="14" fill="none" stroke="#1f2b22"/></g></svg>\n`;
}

// --- main -----------------------------------------------------------------------------------

const date = arg('date') ? new Date(`${arg('date')}T12:00:00Z`) : new Date();
const sea = season(date);
let lvl, releases, reason;
if (arg('level')) {
  lvl = Number(arg('level'));
  releases = Number(arg('releases') ?? 1);
  reason = ['', 'last activity 41 days ago', 'last activity 19 days ago', 'last activity today · 3 active days in the last 2 weeks',
    'last activity today · 6 active days in the last 2 weeks', 'last activity today · 11 active days in the last 2 weeks'][lvl];
} else {
  const data = await activity();
  lvl = level(data.counts);
  releases = data.releases;
  reason = why(data.counts);
}
const out = arg('out') ?? 'assets/garden.svg';
writeFileSync(out, svg(lvl, sea, releases, reason));
if (!arg('out')) {
  const readme = readFileSync('README.md', 'utf8');
  const alt = /alt="Slinky's garden[^"]*"/;
  if (!alt.test(readme)) throw new Error('The garden image is not in README.md');
  writeFileSync('README.md', readme.replace(alt, `alt="Slinky's garden: level ${lvl} of 5, ${NAMES[lvl]}"`));
}
console.log(`garden level ${lvl} (${NAMES[lvl]}), ${sea.label}, ${releases} release(s)`);
