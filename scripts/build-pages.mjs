// Generates every HTML page from src/content.mjs and writes pages.json for Vite.
// Runs automatically before `npm run dev` and `npm run build`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site, nav, statement, practice, steps, forums, principles, aor, faqs, disclaimer, interview, story, journey, beyond, glance, counsel, routine, RECORD_AREAS } from '../src/content.mjs';
import { posts, topics } from '../src/posts.mjs';
import { loadInstagram } from '../src/instagram.mjs';

import { MARK, MARK_VIEWBOX, NAME, NAME_VIEWBOX, CHAMBERS, CHAMBERS_VIEWBOX, STAGE_VIEWBOX, STAGE_MARK, STAGE_NAME } from '../src/marks.js';

const ROOT = join(import.meta.dirname, '..');
// Posts for the Blogs page: BLOG/instagram-embeds.txt, in the order they were pasted.
const feed = loadInstagram(join(ROOT, 'BLOG', 'instagram-embeds.txt'));
const YEAR = new Date().getFullYear();
const FONTS = 'https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Lato:wght@300;400;700&display=swap';
const DIMS = { lamp: [1080, 1350], desk: [1080, 1350], portrait: [1080, 1350], study: [1080, 1350], robes: [800, 752] };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
const count = WORDS[practice.length];
const Count = count[0].toUpperCase() + count.slice(1);
const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const img = (name, alt, { sizes = '100vw', eager = false } = {}) =>
  `<img src="/images/${name}-lg.webp" srcset="/images/${name}-sm.webp 640w, /images/${name}-lg.webp ${DIMS[name][0]}w" sizes="${sizes}" width="${DIMS[name][0]}" height="${DIMS[name][1]}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const btn = (label, href, cls = '') => `<a class="btn ${cls}" href="${href}"><span>${esc(label)}</span>${arrow}</a>`;
const sec = (n, label) => `<p class="sec"><span>§ ${pad(n)}</span>${esc(label)}</p>`;

/* ---------- legal procedures are written as proper nouns ---------- */
// Longest phrases first, so "Special Leave Petitions" wins over "Petitions".
const PROCEDURES = [
  'special leave petitions', 'special leave petition', 'civil appeals', 'criminal appeals', 'statutory appeals', 'appeals', 'appeal',
  'transfer petitions', 'review petitions', 'review petition', 'curative petitions', 'contempt petitions', 'writ petitions', 'writ petition', 'writ jurisdiction', 'writs', 'writ',
  'criminal miscellaneous petitions', 'civil miscellaneous petitions', 'criminal petitions', 'civil petitions', 'company and insolvency petitions', 'company petitions', 'insolvency petitions', 'petitions', 'petition',
  'recovery suits', 'civil suits', 'suits', 'suit', 'commercial recovery', 'contract enforcement', 'specific performance', 'quashing', 'bail',
  'trials', 'trial', 'conviction', 'acquittal', 'sentence', 'pleadings', 'pleading', 'applications', 'application', 'drafting', 'filing', 'hearing', 'review', 'contempt', 'limitation',
  'legal notice', 'family disputes', 'family matters', 'civil disputes', 'criminal matters', 'civil matters', 'company matters', 'criminal cases', 'criminal case', 'fundamental rights', 'corporate obligations',
].sort((a, b) => b.length - a.length);
const SMALL = new Set(['and', 'of', 'in', 'the', 'to', 'for', 'on', 'under']);
const proper = (m) => m.replace(/[A-Za-z]+/g, (w, i) => (i > 0 && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1)));
const PROC_RE = new RegExp(String.raw`(?<![\w-])(` + PROCEDURES.map((x) => x.replace(/ /g, String.raw`\s+`)).join('|') + String.raw`)(?![\w-])`, 'gi');
// Visible text in <body> only: never tags, attributes or scripts. The rule now covers the advocate's own
// writing too (client's instruction: every legal procedure is a proper noun). V(...) still marks his words;
// to exempt them again, wrap with `<!--v-->${html}<!--/v-->`.
const V = (html) => html;
function capitaliseProcedures(html) {
  const at = html.indexOf('<body');
  let skip = 0;
  const body = html
    .slice(at)
    .split(/(<!--v-->[\s\S]*?<!--\/v-->)/)
    .map((chunk) =>
      chunk.startsWith('<!--v-->')
        ? chunk.slice(8, -9)
        : chunk
            .split(/(<[^>]+>)/)
            .map((part) => {
              if (part.startsWith('<')) {
                if (/^<(script|style|svg)\b/i.test(part) && !part.endsWith('/>')) skip++;
                else if (/^<\/(script|style|svg)>/i.test(part)) skip = Math.max(0, skip - 1);
                return part;
              }
              return skip ? part : part.replace(PROC_RE, proper);
            })
            .join('')
    );
  return html.slice(0, at) + body.join('');
}

/* ---------- the logo (generated from the client's PDF by scripts/extract-logo.py) ---------- */
// The mark is defined once per page and reused with <use>. The name and "Chambers of" are drawn letter by letter.
const sprite = `<svg class="sprite" width="0" height="0" aria-hidden="true"><defs><symbol id="mk" viewBox="${MARK_VIEWBOX}"><path d="${MARK}"/></symbol></defs></svg>`;
const mark = (cls = '') => `<svg class="mk ${cls}" viewBox="${MARK_VIEWBOX}" aria-hidden="true"><use href="#mk"/></svg>`;
const glyphs = (vb, paths, cls) => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
const wordmark = `<span class="wm">${glyphs(CHAMBERS_VIEWBOX, CHAMBERS, 'wm-ch')}${glyphs(NAME_VIEWBOX, NAME, 'wm-name')}</span>`;
// One path that morphs between the mark and the name (see morphs() in src/main.js).
const stage = (cls, start, attr) => `<svg class="stage ${cls}" viewBox="${STAGE_VIEWBOX}" role="img" aria-label="${esc(site.firm)}"><path ${attr} d="${start === 'mark' ? STAGE_MARK : STAGE_NAME}"/></svg>`;

/* ---------- line drawings for the journey: drawn on as each chapter scrolls in ---------- */
const hlines = (y0, n, x0, x1, gap) => Array.from({ length: n }, (_, k) => `<path d="M${x0} ${y0 + k * gap}H${k === n - 1 ? x0 + (x1 - x0) * 0.6 : x1}"/>`).join('');
const ART = {
  // a folded newspaper
  paper: `<path d="M70 60h250v190a14 14 0 0 1-14 14H84a14 14 0 0 1-14-14z"/><path d="M320 96h30v154a14 14 0 0 1-28 0"/><path class="ac" d="M96 88h198"/><path class="ac" d="M96 104h198"/><path d="M96 126h92v70H96z"/>${hlines(128, 6, 204, 294, 13)}${hlines(214, 3, 96, 294, 13)}`,
  // a stack of briefs tied with tape, and a pen
  briefs: `<path d="M80 232h240v26H80z"/><path d="M94 206h220v26H94z"/><path d="M74 180h238v26H74z"/><path d="M98 154h214v26H98z"/><path class="ac" d="M188 154v104"/><path class="ac" d="M208 154v104"/><g class="nod"><path d="M246 150l62-90 16 11-62 90-20 7z"/><path d="M297 76l16 11"/></g>`,
  // the dome and colonnade of the Court
  court: `<path d="M44 256h312"/><path d="M58 242h284"/>${[92, 135, 178, 222, 265, 308].map((x) => `<path d="M${x} 242V160"/>`).join('')}<path d="M70 160h260"/><path d="M82 146h236"/><path d="M152 146v-34h96v34"/><path d="M152 112a48 48 0 0 1 96 0"/><path d="M200 64V34"/><g class="flutter"><path class="ac" d="M200 34h22l-6 7 6 7h-22"/></g>`,
  // the scales of justice
  scales: `<path d="M200 44v206"/><path d="M150 262h100"/><path d="M168 250h64"/><circle cx="200" cy="36" r="8"/><g class="sway"><path class="ac" d="M84 84q116-26 232 0"/><path d="M84 84l-44 92h88z"/><path d="M316 84l-44 92h88z"/><path d="M40 176a44 22 0 0 0 88 0"/><path d="M272 176a44 22 0 0 0 88 0"/></g>`,
  // an open book, with the sign of equality on the page
  book: `<path d="M200 96c-30-18-80-20-120-8v150c40-12 90-10 120 8 30-18 80-20 120-8V88c-40-12-90-10-120 8z"/><path d="M200 96v150"/><g class="pulse"><path class="ac" d="M110 150h60"/><path class="ac" d="M110 172h60"/></g>${hlines(140, 5, 230, 292, 16)}`,
  // a mountain border, with a post on the ridge
  ridge: `<path d="M10 236l70-96 38 46 62-112 60 98 44-52 106 116"/><path d="M10 262l96-58 64 34 76-50 70 44 74-30"/><path d="M180 74V36"/><g class="flutter" style="transform-origin:180px 45px"><path class="ac" d="M180 36h30l-8 9 8 9h-30"/></g><path d="M118 186l-16 30"/><path d="M240 172l14 34"/><path d="M284 120l-12 26"/>`,
  // two desks, each with its own lamp
  lamps: `<path d="M40 250h130"/><path d="M230 250h130"/><path d="M105 250v-74"/><path d="M105 176l-36-52h72z"/><path d="M295 250v-74"/><path d="M295 176l-36-52h72z"/><g class="pulse"><path class="ac" d="M77 190h56"/><path class="ac" d="M85 204h40"/></g><g class="pulse late"><path class="ac" d="M267 190h56"/><path class="ac" d="M275 204h40"/></g>`,
};
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
const chapArt = (key, k) =>
  `<div class="chap-art" aria-hidden="true"><span class="chap-ghost" data-ghost>${ROMAN[k]}</span><i class="chap-glow" data-glow></i><svg viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" data-draw>${ART[key]}</svg></div>`;

/* ---------- shared chrome ---------- */
const head = ({ title, description, path, noindex }) => `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${path}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.url}/images/lamp-lg.webp">
<meta name="theme-color" content="#0b0d11">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/src/style.css">
<script>(function(d){var c=d.documentElement.classList;c.add('js');try{if(!sessionStorage.getItem('aa-seen'))c.add('first');if(sessionStorage.getItem('aa-leave'))c.add('arriving')}catch(e){}setTimeout(function(){if(!window.__aa)c.remove('js','first','arriving')},6000)})(document)</script>
</head>`;

const brand = `<a class="brand" href="/" aria-label="${esc(site.firm)}, home" data-brand>${glyphs(CHAMBERS_VIEWBOX, CHAMBERS, 'brand-ch')}${stage('brand-stage', 'mark', 'data-morph-brand')}</a>`;

const header = (path) => `
${sprite}
<div class="loader" aria-hidden="true"><div class="loader-in">${glyphs(CHAMBERS_VIEWBOX, CHAMBERS, 'loader-ch')}${stage('loader-stage', 'mark', 'data-morph-in')}<p class="loader-role">${esc(site.role)} · ${esc(site.court)}</p></div></div>
<div class="sheet" aria-hidden="true">${mark('sheet-mark')}</div>
<aside class="folio" aria-hidden="true"><span class="folio-name">A.A.</span><i></i><span class="folio-sec" data-folio-label>Chambers</span><i></i><span class="folio-n" data-folio-n>00</span></aside>
<a class="skip" href="#main">Skip to content</a>
<header class="header" data-header>
  ${brand}
  <nav class="nav" aria-label="Main">
    ${nav.map((n) => `<a href="${n.href}"${n.href === path || (n.href !== '/' && path.startsWith(n.href)) ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('')}
  </nav>
  <button class="burger" type="button" data-burger aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
</header>
<div class="menu" id="menu" data-menu aria-hidden="true">
  <nav aria-label="Mobile">
    ${nav.map((n, i) => `<a href="${n.href}"><small>${pad(i + 1)}</small><span>${esc(n.label)}</span></a>`).join('')}
  </nav>
  <p class="menu-foot">${esc(site.role)} · ${esc(site.court)}</p>
</div>`;

const contactLines = () =>
  [
    site.phone && `<a href="tel:${site.phone.replace(/[^+\d]/g, '')}">${esc(site.phone)}</a>`,
    site.email && `<a href="mailto:${site.email}">${esc(site.email)}</a>`,
    site.address && `<span>${esc(site.address)}</span>`,
    site.linkedin && `<a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`,
    site.instagram && `<a href="${site.instagram}" target="_blank" rel="noopener">Instagram profile</a>`,
  ].filter(Boolean);

const cta = (n) => `
<section class="cta dark" data-folio="Contact">
  <div class="wrap">
    ${sec(n, 'Contact')}
    <h2 class="cta-title" data-split>Bring the papers.<br><em>We will read them.</em></h2>
    <p class="cta-lead" data-rise>Every matter starts with the file. Write to the chambers with a short note of what has happened and the next date, if a court has fixed one.</p>
    <div data-rise>${btn('Contact the chambers', '/contact/', 'btn-light')}</div>
  </div>
</section>`;

const footer = () => `
<footer class="footer dark">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${glyphs(CHAMBERS_VIEWBOX, CHAMBERS, 'footer-ch')}${stage('footer-stage', 'name', 'data-morph-loop')}
        <p class="footer-role">${esc(site.role)} · ${esc(site.court)}</p>
      </div>
      <nav class="footer-col" aria-label="Footer">
        <p class="footer-h">Chambers</p>
        ${nav.map((n) => `<a href="${n.href}">${esc(n.label)}</a>`).join('')}
      </nav>
      <nav class="footer-col" aria-label="Practice areas">
        <p class="footer-h">Practice</p>
        ${practice.map((p) => `<a href="/practice/${p.slug}/">${esc(p.title)}</a>`).join('')}
      </nav>
      <div class="footer-col">
        <p class="footer-h">Courts</p>
        ${forums.map(([f]) => `<span>${esc(f)}</span>`).join('')}
        ${contactLines().length ? `<p class="footer-h footer-gap">Reach us</p>${contactLines().join('')}` : ''}
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${YEAR} ${esc(site.firm)}, ${esc(site.city)}</p>
      <p class="footer-note">This website is for information only. It is not advertising or solicitation, as required by the Bar Council of India, and nothing on it is legal advice. <button type="button" class="text-btn" data-disclaimer-open>Read the disclaimer</button></p>
      <button type="button" class="to-top" data-to-top aria-label="Back to top">${arrow}</button>
    </div>
  </div>
</footer>
<div class="disclaimer" data-disclaimer data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="dc-title" hidden>
  <div class="dc-card">
    <div class="dc-body" data-lenis-prevent>
      <p class="sec"><span>§</span>Bar Council of India</p>
      <h2 id="dc-title">Disclaimer</h2>
      <p>${esc(disclaimer[0])}</p>
      <ul>${disclaimer.slice(1).map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
    </div>
    <div class="dc-foot"><button type="button" class="btn" data-disclaimer-agree><span>I agree</span>${arrow}</button></div>
  </div>
</div>`;

const page = (meta, body) =>
  capitaliseProcedures(`${head(meta)}
<body data-page="${meta.id}">
${header(meta.path)}
<main id="main">
${body}
</main>
${footer()}
<script type="module" src="/src/main.js"></script>
</body>
</html>
`);

const phero = ({ crumbs, title, lead, folio, small, cls = '' }) => `
<section class="phero${cls ? ` ${cls}` : ''}" data-folio="${esc(folio)}">
  <div class="wrap">
    <p class="crumbs">${crumbs.map((c) => (c.href ? `<a href="${c.href}">${esc(c.label)}</a>` : `<span>${esc(c.label)}</span>`)).join('<i>/</i>')}</p>
    <h1 class="phero-title${small ? ' phero-title-sm' : ''}" data-split data-split-now>${title}</h1>
    ${lead ? `<p class="phero-lead" data-rise data-rise-now>${esc(lead)}</p>` : ''}
  </div>
</section>`;

const rows = (from = 0, to = practice.length) => `
<ol class="rows">
  ${practice
    .slice(from, to)
    .map(
      (p, k, a, i = from + k) => `<li class="row" data-rise>
    <a href="/practice/${p.slug}/">
      <span class="row-n">${pad(i + 1)}</span>
      <span class="row-t">${esc(p.title)}</span>
      <span class="row-d">${esc(p.short)}</span>
      <span class="row-go">${arrow}</span>
    </a>
  </li>`
    )
    .join('\n  ')}
</ol>`;

const forumList = () => `
<ul class="forums">
  ${forums.map(([f, d], i) => `<li data-rise><span class="forum-n">${pad(i + 1)}</span><h3>${esc(f)}</h3><p>${esc(d)}</p></li>`).join('\n  ')}
</ul>`;

const excerpt = (t, n = 170) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)).replace(/[\s,;:—-]+$/, '') + '…');
const notes = (list) => `
<ol class="rows notes">
  ${list
    .map(
      (n) => `<li class="row" data-rise>
    <a href="/writing/${n.slug}/">
      <span class="row-n">${n.year}</span>
      <span class="row-t">${V(esc(n.title))}</span>
      <span class="row-d">${V(esc(excerpt(n.body[0])))}</span>
      <span class="row-go">${arrow}</span>
    </a>
  </li>`
    )
    .join('\n  ')}
</ol>`;

/* ---------- pages ---------- */
const home = () =>
  page(
    { id: 'home', path: '/', title: `${site.firm} | ${site.role}, ${site.court}`, description: `${site.firm}, ${site.city}. ${site.role} of the ${site.court}. Supreme Court Appeals, Criminal Litigation, Writ Petitions, Civil and Commercial matters.` },
    `
<section class="hero dark" data-folio="Chambers" data-hero>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow" data-hero-fade>${esc(site.role)} <i></i> ${esc(site.court)}</p>
      <h1 class="hero-title" aria-label="${esc(site.firm)}">
        <span class="ln ln-sub ln-pre"><span><em>Chambers of</em></span></span>
        <span class="ln"><span>Aakarshan</span></span>
        <span class="ln"><span>Aditya</span></span>
      </h1>
      <p class="hero-lead" data-hero-fade>A litigation chambers in ${esc(site.city)}, on record before the ${esc(site.court)} and appearing in the High Court and the District Courts.</p>
      <div class="hero-cta" data-hero-fade>${btn('The practice', '/practice/', 'btn-light')}<a class="link" href="/contact/">Contact the chambers</a></div>
    </div>
    <figure class="hero-photo" data-hero-photo>
      <div class="hero-photo-in">${img('lamp', `${site.name}, Advocate-on-Record, reading a brief by lamplight`, { sizes: '(min-width: 900px) 40vw, 90vw', eager: true })}</div>
      <figcaption><span>Fig. 1</span>Reading the brief</figcaption>
    </figure>
  </div>
  <ul class="hero-foot">
    ${forums.map(([f]) => `<li data-hero-fade>${esc(f)}</li>`).join('')}
    <li class="hero-scroll" data-hero-fade>Scroll<i></i></li>
  </ul>
</section>

<section class="statement" data-folio="On record">
  <div class="wrap">
    ${sec(1, 'On record')}
    <p class="statement-text" data-scrub>${esc(statement)}</p>
  </div>
</section>

<section class="index" data-folio="Practice">
  <div class="wrap">
    <header class="sec-head">
      ${sec(2, 'Practice')}
      <h2 data-split>${Count} areas of work,<br><em>one standard of preparation.</em></h2>
    </header>
    ${rows()}
  </div>
</section>

<section class="adv" data-folio="The Advocate">
  <div class="wrap adv-grid">
    <figure class="adv-photo" data-reveal>${img('portrait', `Portrait of ${site.name}`, { sizes: '(min-width: 900px) 38vw, 90vw' })}</figure>
    <div class="adv-copy">
      ${sec(3, 'The Advocate')}
      <h2 data-split>${esc(site.name)}</h2>
      <p class="adv-role" data-rise>${esc(site.role)}, ${esc(site.court)}</p>
      <p data-rise>${esc(site.name)} leads the chambers. In practice in Delhi since 2011 and an Advocate-on-Record since 2018, he files and conducts matters in the Supreme Court in his own name, and is answerable to the Court for each of them.</p>
      <p data-rise>The same habits run through the work in the High Court and the District Courts: a complete record, a careful draft and a client who always knows where the matter stands.</p>
      <div data-rise><a class="link link-dark" href="/about/">About the advocate ${arrow}</a></div>
    </div>
  </div>
</section>

<section class="steps dark" data-folio="Method" data-steps>
  <div class="steps-pin">
    <div class="wrap steps-head">
      ${sec(4, 'Method')}
      <h2 data-split>How a matter moves<br><em>through the chambers.</em></h2>
    </div>
    <div class="steps-track" data-steps-track>
      ${steps.map(([t, d], i) => `<article class="step"><span class="step-n">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('\n      ')}
    </div>
    <div class="steps-bar" aria-hidden="true"><i data-steps-bar></i></div>
  </div>
</section>

<section class="courts" data-folio="Courts">
  <div class="wrap courts-grid">
    <div>
      <header class="sec-head">
        ${sec(5, 'Courts')}
        <h2 data-split>Where the chambers<br><em>appear.</em></h2>
      </header>
      ${forumList()}
    </div>
    <figure class="courts-photo" data-reveal>${img('study', `${site.name} standing at his desk in the study`, { sizes: '(min-width: 900px) 34vw, 90vw' })}<figcaption><span>Fig. 2</span>The chambers</figcaption></figure>
  </div>
</section>

<section class="index writing-home" data-folio="Writing">
  <div class="wrap">
    <header class="sec-head sec-head-split">
      <div>
        ${sec(6, 'Writing')}
        <h2 data-split>Notes on the law,<br><em>the Bar and Bihar.</em></h2>
      </div>
      <div data-rise><a class="link link-dark" href="/writing/">All writing ${arrow}</a></div>
    </header>
    ${notes(posts.slice(0, 3))}
  </div>
</section>
${cta(7)}`
  );

const about = () =>
  page(
    { id: 'about', path: '/about/', title: `${site.name}, ${site.role} | ${site.firm}`, description: `${site.name} is an ${site.role} of the ${site.court}, in practice in Delhi since 2011 and on record since 2018.` },
    `${phero({ folio: 'The Advocate', crumbs: [{ label: 'Chambers', href: '/' }, { label: 'The Advocate' }], title: `${esc(site.name)},<br><em>on the record.</em>`, lead: `${site.role} of the ${site.court}. In practice since 2011, on record since 2018.` })}

<section class="bio">
  <div class="wrap bio-grid">
    <figure class="bio-photo" data-reveal>${img('portrait', `Portrait of ${site.name}`, { sizes: '(min-width: 900px) 40vw, 90vw', eager: true })}</figure>
    <div class="bio-copy">
      ${sec(1, 'Profile')}
      <p class="bio-lead" data-rise>${esc(site.name)} is an ${esc(site.role)} of the ${esc(site.court)}. He files and conducts matters there in his own name and appears in the High Court and the District Courts.</p>
      ${story.map((t) => `<p data-rise>${esc(t)}</p>`).join('\n      ')}
      <dl class="glance" data-rise>${glance.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <p data-rise>His practice covers ${practice.map((p) => esc(p.title)).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
    </div>
  </div>
</section>

<section class="journey" data-folio="Journey">
  <div class="wrap">
    <header class="sec-head">
      ${sec(2, 'Journey')}
      <h2 data-split>From a small town<br><em>to the Supreme Court.</em></h2>
    </header>
  </div>
  <ol class="chapters">
    ${journey
      .map(
        ([when, t, d, a], k) => `<li class="chap">
      ${chapArt(a, k)}
      <div class="wrap chap-in">
        <p class="chap-n" data-rise><span>${ROMAN[k]}</span>${esc(when)}</p>
        <div class="chap-copy"><h3 data-rise>${esc(t)}</h3>${d.map((x) => `<p data-rise>${esc(x)}</p>`).join('')}</div>
      </div>
    </li>`
      )
      .join('\n    ')}
  </ol>
  <div class="wrap">
    <figure class="pull" data-rise>
      <blockquote>${V(`“${esc(interview.quote)}”`)}</blockquote>
      <figcaption><span>${esc(site.name)}</span><a href="${interview.url}" target="_blank" rel="noopener">${esc(interview.label)}</a></figcaption>
    </figure>
  </div>
</section>

<section class="aor dark" data-folio="On record">
  <div class="wrap">
    <header class="sec-head">
      ${sec(3, 'On record')}
      <h2 data-split>What it means to be an<br><em>Advocate-on-Record.</em></h2>
    </header>
    <ol class="aor-list">
      ${aor.map(([t, d], i) => `<li data-rise><span>${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
    <p class="aor-src" data-rise>Source: Order IV, Supreme Court Rules, 2013.</p>
  </div>
</section>

<section class="beyond" data-folio="Beyond the brief">
  <div class="wrap">
    <header class="sec-head">
      ${sec(4, 'Beyond the brief')}
      <h2 data-split>The Bar, the Court<br><em>and those who serve.</em></h2>
    </header>
    <ul class="beyond-list">
      ${beyond.map(([t, d], i) => `<li data-rise><span>${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ul>
    <div data-rise><a class="link link-dark" href="/writing/">Read his writing ${arrow}</a></div>
  </div>
</section>

<section class="counsel" data-folio="In his words">
  <div class="wrap"><div class="area-grid counsel-grid">
    <div class="area-side">
      ${sec(5, 'In his words')}
      <h2 class="counsel-h" data-split>What he tells<br><em>young lawyers.</em></h2>
      ${routine.map((t) => `<p class="counsel-p" data-rise>${esc(t)}</p>`).join('\n      ')}
      <p class="counsel-src" data-rise>Paraphrased from his <a href="${interview.url}" target="_blank" rel="noopener">conversation with SuperLawyer</a>, November 2024.</p>
    </div>
    <ol class="area-points">
      ${counsel.map(([t, d], k) => `<li data-rise><span>${pad(k + 1)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('\n      ')}
    </ol>
  </div></div>
</section>

<section class="principles" data-folio="Principles">
  <div class="wrap">
    <header class="sec-head">
      ${sec(6, 'Principles')}
      <h2 data-split>Four words the chambers<br><em>work by.</em></h2>
    </header>
    <ul class="principles-list">
      ${principles.map(([t, d]) => `<li data-rise><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="plates" data-folio="Chambers">
  <div class="wrap">
    ${sec(7, 'In chambers')}
    <div class="plates-grid">
      <figure data-reveal>${img('desk', `${site.name} reading papers at his desk`, { sizes: '(min-width: 900px) 30vw, 90vw' })}<figcaption><span>Fig. 1</span>At the desk</figcaption></figure>
      <figure data-reveal>${img('robes', `${site.name} in court dress at his chambers`, { sizes: '(min-width: 900px) 30vw, 90vw' })}<figcaption><span>Fig. 2</span>In court dress</figcaption></figure>
      <figure data-reveal>${img('study', `${site.name} standing in the study`, { sizes: '(min-width: 900px) 30vw, 90vw' })}<figcaption><span>Fig. 3</span>The study</figcaption></figure>
    </div>
  </div>
</section>
${cta(8)}`
  );

const writingIndex = () =>
  page(
    { id: 'writing', path: '/writing/', title: `Writing | ${site.firm}`, description: `Essays and notes by ${site.name} on the Supreme Court, the legal profession, the justice system and Bihar.` },
    `${phero({ folio: 'Writing', crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Writing' }], title: 'Notes from<br><em>practice.</em>', lead: `Essays and notes by ${site.name} on the Supreme Court, the profession, the justice system and Bihar. They were first published on his LinkedIn and are his personal views.` })}
${topics
  .map((t, i) => {
    const list = posts.filter((n) => n.topic === t);
    return list.length
      ? `
<section class="index index-page writing-group" data-folio="${esc(t)}">
  <div class="wrap">
    ${sec(i + 1, t)}
    ${notes(list)}
  </div>
</section>`
      : '';
  })
  .join('')}
${cta(topics.length + 1)}`
  );

const postPage = (n, i) => {
  const next = posts[(i + 1) % posts.length];
  return page(
    { id: 'post', path: `/writing/${n.slug}/`, title: `${n.title} | ${site.name}`, description: excerpt(n.body[0], 155) },
    `${phero({ small: true, folio: n.topic, crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Writing', href: '/writing/' }, { label: n.topic }], title: V(esc(n.title)) })}

<article class="post">
  <div class="wrap post-grid">
    <aside class="post-side" data-rise>
      <p class="post-by">${esc(site.name)}<span>${esc(site.role)}, ${esc(site.court)}</span></p>
      <p class="post-note">First published on LinkedIn, ${n.year}. These are the author’s personal views and are not legal advice.</p>
      <a class="link link-dark" href="${site.linkedin}" target="_blank" rel="noopener">Follow on LinkedIn ${arrow}</a>
    </aside>
    <div class="post-body">
      ${V(n.body.map((t, k) => `<p${k === 0 ? ' class="post-lead"' : ''} data-rise>${esc(t)}</p>`).join('\n      '))}
      <p class="post-sign" data-rise>— ${esc(site.name)}</p>
    </div>
  </div>
</article>

<a class="next" href="/writing/${next.slug}/" data-folio="Next">
  <div class="wrap">
    <p class="sec"><span>Next</span>${esc(next.topic)}</p>
    <p class="next-title next-title-sm">${V(esc(next.title))} ${arrow}</p>
  </div>
</a>
${cta(1)}`
  );
};

const arrowUp = arrow.replace('<svg ', '<svg class="arrow-up" ');
const blogsIndex = () => {
  const reels = feed.filter((p) => p.kind === 'reel').length;
  const mixed = reels > 0 && reels < feed.length; // labels and filters only when there is something to tell apart
  const chip = (k, label, n, on = false) =>
    `<button class="blog-chip${on ? ' is-on' : ''}" type="button" data-blog-filter="${k}" aria-pressed="${on}">${label}<sup>${n}</sup></button>`;
  const card = (p) => `
      <article class="blog-card" data-blog-card data-kind="${p.kind}" data-url="${p.url}" data-embed="${p.embed}" tabindex="0" role="button" aria-label="Post No. ${p.n}: bring to front">
        <div class="blog-card-top"><span class="blog-n">No. ${p.n}</span>${mixed ? `<span class="blog-kind">${p.kind === 'reel' ? 'Reel' : 'Post'}</span>` : ''}</div>
        <div class="blog-embed"><iframe src="${p.embed}" title="Post No. ${p.n}" loading="lazy" scrolling="no" tabindex="-1"></iframe></div>
      </article>`;
  return page(
    { id: 'blogs', path: '/blogs/', title: `Blogs | ${site.firm}`, description: `Blogs and short legal notes by ${site.name}, ${site.role}, ${site.court}: the law, the courts and the profession, from ${site.firm}.` },
    `${phero({ cls: 'phero-blogs', folio: 'Blogs', crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Blogs' }], title: 'Notes from<br><em>the Bar.</em>', lead: `Short notes on the law, the courts and the profession by ${site.name}, as shared on his social handle.` })}

<section class="blogs" data-folio="Feed" data-blogs>
  <div class="wrap">
    <header class="sec-head${mixed ? ' sec-head-split' : ''}">
      <div>
        ${sec(1, 'Feed')}
        <h2 data-split>From our <em>feed.</em></h2>
      </div>
      ${mixed ? `<div class="blog-chips" role="group" aria-label="Filter posts" data-rise>${chip('all', 'All', feed.length, true)}${chip('post', 'Posts', feed.length - reels)}${chip('reel', 'Reels', reels)}</div>` : ''}
    </header>
    <div class="blog-grid" data-blog-grid>${feed.map(card).join('')}
    </div>
  </div>
</section>

<section class="index blogs-writing" data-folio="Writing">
  <div class="wrap">
    <header class="sec-head sec-head-split">
      <div>
        ${sec(2, 'Writing')}
        <h2 data-split>Longer notes,<br><em>in his own words.</em></h2>
      </div>
      <div data-rise><a class="link link-dark" href="/writing/">All writing ${arrow}</a></div>
    </header>
    ${notes(posts.slice(0, 3))}
  </div>
</section>

<div class="blog-pop" data-blog-pop data-lenis-prevent hidden>
  <div class="blog-pop-shade" data-blog-close></div>
  <div class="blog-pop-card" data-blog-pop-card role="dialog" aria-modal="true" aria-label="Post">
    <div class="blog-card-top"><span class="blog-n" data-blog-pop-n></span>${mixed ? '<span class="blog-kind" data-blog-pop-kind></span>' : ''}</div>
    <a class="blog-pop-link" data-blog-pop-link href="#" target="_blank" rel="noopener" aria-label="Open the full post in a new tab">
      <div class="blog-embed"><iframe data-blog-pop-frame title="Post" scrolling="no" tabindex="-1"></iframe></div>
      <span class="blog-pop-cta">Click again to view the full post ${arrowUp}</span>
    </a>
  </div>
  <button class="blog-pop-close" type="button" data-blog-close aria-label="Close"><span></span><span></span></button>
</div>
${cta(3)}`
  );
};

const practiceIndex = () =>
  page(
    { id: 'practice', path: '/practice/', title: `Practice areas | ${site.firm}`, description: `Practice areas of ${site.firm}: ${practice.map((p) => p.title).join(', ')}.` },
    `${phero({ folio: 'Practice', crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Practice' }], title: `The practice,<br><em>in ${count} parts.</em>`, lead: 'Litigation from the District Courts to the Supreme Court of India. Each area below sets out what the chambers do in it.' })}

<section class="index index-page" data-folio="Before the courts">
  <div class="wrap">
    ${sec(1, 'Before the courts')}
    ${rows(0, RECORD_AREAS)}
  </div>
</section>

<section class="index index-page index-more" data-folio="Further areas">
  <div class="wrap">
    ${sec(2, 'Further areas of practice')}
    ${rows(RECORD_AREAS)}
  </div>
</section>

<section class="courts" data-folio="Courts">
  <div class="wrap">
    <header class="sec-head">
      ${sec(3, 'Courts')}
      <h2 data-split>Where the chambers<br><em>appear.</em></h2>
    </header>
    ${forumList()}
  </div>
</section>
${cta(4)}`
  );

const practicePage = (p, i) => {
  const next = practice[(i + 1) % practice.length];
  const words = p.title.split(' ');
  const last = words.pop();
  return page(
    { id: 'area', path: `/practice/${p.slug}/`, title: `${p.title} | ${site.firm}`, description: p.short },
    `${phero({ folio: p.title, crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Practice', href: '/practice/' }, { label: `${pad(i + 1)} of ${pad(practice.length)}` }], title: `${esc(words.join(' '))} <em>${esc(last)}</em>`, lead: p.short })}

<section class="area">
  <div class="wrap area-grid">
    <div class="area-side">
      ${sec(1, 'Scope')}
      <p class="area-intro" data-rise>${esc(p.intro)}</p>
      <div class="area-laws" data-rise><p>Law most often in play</p><ul>${p.laws.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>
    </div>
    <ol class="area-points">
      ${p.points.map(([t, d], k) => `<li data-rise><span>${pad(k + 1)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="method dark" data-folio="Method">
  <div class="wrap">
    <header class="sec-head">
      ${sec(2, 'Method')}
      <h2 data-split>How a matter moves<br><em>through the chambers.</em></h2>
    </header>
    <ol class="method-list">
      ${steps.map(([t, d], k) => `<li data-rise><span>${pad(k + 1)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<a class="next" href="/practice/${next.slug}/" data-folio="Next">
  <div class="wrap">
    <p class="sec"><span>Next</span>${pad(((i + 1) % practice.length) + 1)} of ${pad(practice.length)}</p>
    <p class="next-title">${esc(next.title)} ${arrow}</p>
  </div>
</a>
${cta(3)}`
  );
};

const contact = () => {
  const lines = contactLines();
  return page(
    { id: 'contact', path: '/contact/', title: `Contact | ${site.firm}`, description: `Contact ${site.firm}, ${site.city}.` },
    `${phero({ folio: 'Contact', crumbs: [{ label: 'Chambers', href: '/' }, { label: 'Contact' }], title: 'Write to<br><em>the chambers.</em>', lead: 'Tell us briefly what has happened, which court the matter is in and the next date, if one is fixed.' })}

<section class="contact">
  <div class="wrap contact-grid">
    <div class="contact-side">
      ${sec(1, 'Chambers')}
      <p class="contact-firm" data-rise>${esc(site.firm)}<br><span>${esc(site.role)}, ${esc(site.court)}</span></p>
      <div class="contact-lines" data-rise>${lines.length ? lines.join('') : `<span>${esc(site.city)}</span><span class="muted">Phone and email will be listed here shortly. Until then, please use the form.</span>`}</div>
      <figure class="contact-photo" data-reveal>${img('desk', `${site.name} reading papers at his desk`, { sizes: '(min-width: 900px) 28vw, 90vw' })}</figure>
    </div>
    <form class="form" data-form novalidate>
      ${sec(2, 'Your note')}
      <label><span>Full name</span><input name="name" autocomplete="name" required></label>
      <label><span>Mobile number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
      <label><span>Email</span><input name="email" type="email" autocomplete="email"></label>
      <label><span>Matter</span><select name="area">${practice.map((p) => `<option>${esc(p.title)}</option>`).join('')}<option>Other</option></select></label>
      <label><span>What has happened</span><textarea name="message" rows="5" required></textarea></label>
      <p class="form-note">Sending this note does not create an advocate–client relationship. Please do not include confidential documents.</p>
      <button class="btn" type="submit"><span>Send the note</span>${arrow}</button>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="faq" data-folio="Questions">
  <div class="wrap faq-grid">
    <header class="sec-head">
      ${sec(3, 'Questions')}
      <h2 data-split>Before you<br><em>write.</em></h2>
    </header>
    <div class="faq-list">
      ${faqs.map(([q, a]) => `<details data-rise><summary><span>${esc(q)}</span><i></i></summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>`
  );
};

const notFound = () =>
  page(
    { id: 'nf', path: '/404', noindex: true, title: `Page not found | ${site.firm}`, description: 'This page is not on the record.' },
    `${phero({ folio: 'Not found', crumbs: [{ label: 'Chambers', href: '/' }, { label: '404' }], title: 'Not on<br><em>the record.</em>', lead: 'The page you asked for is not here. It may have moved.' })}
<section class="nf"><div class="wrap">${btn('Back to the chambers', '/')}</div></section>`
  );

/* ---------- write ---------- */
const out = [
  ['index.html', home()],
  ['about/index.html', about()],
  ['practice/index.html', practiceIndex()],
  ...practice.map((p, i) => [`practice/${p.slug}/index.html`, practicePage(p, i)]),
  ['writing/index.html', writingIndex()],
  ...posts.map((n, i) => [`writing/${n.slug}/index.html`, postPage(n, i)]),
  ['blogs/index.html', blogsIndex()],
  ['contact/index.html', contact()],
  ['404.html', notFound()],
];
for (const [file, html] of out) {
  const full = join(ROOT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, html);
}
writeFileSync(join(ROOT, 'pages.json'), JSON.stringify(out.map(([f]) => f), null, 2) + '\n');
writeFileSync(
  join(ROOT, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out
    .filter(([f]) => f !== '404.html')
    .map(([f]) => `  <url><loc>${site.url}/${f.replace(/index\.html$/, '')}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(ROOT, 'public', 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`Wrote ${out.length} pages (${feed.length} posts on the Blogs page)`);
