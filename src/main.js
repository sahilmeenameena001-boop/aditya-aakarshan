import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import Lenis from 'lenis';
import { site } from './content.mjs';
import { MORPH } from './morph.js';

// The mark and the name with matching points (precomputed), so the morph starts without a pause.
const toName = { shape: MORPH[1], precompile: MORPH };

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });
window.__aa = 1; // tells the inline fallback in <head> that the script is running

const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const session = (k, v) => {
  try {
    v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v);
  } catch {}
};

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- loader (first visit) and the sheet that turns between pages ---------- */
function intro() {
  const loader = $('.loader');
  const sheet = $('.sheet');
  const first = root.classList.contains('first');
  const arriving = root.classList.contains('arriving');
  session('aa-leave', null);
  session('aa-seen', '1');
  if (reduced || (!first && !arriving)) {
    loader.remove();
    root.classList.remove('first', 'arriving');
    return Promise.resolve();
  }
  if (!first) {
    loader.remove();
    return new Promise((done) => {
      gsap.fromTo(sheet, { yPercent: 0, y: 0 }, { yPercent: -101, duration: 0.9, ease: 'expo.inOut', delay: 0.05, onStart: () => setTimeout(done, 350), onComplete: () => (gsap.set(sheet, { yPercent: 101 }), root.classList.remove('arriving')) });
    });
  }
  gsap.set(sheet, { yPercent: 101, y: 0 });
  root.classList.remove('arriving');
  return new Promise((done) => {
    // The mark arrives, then becomes the name: one path morphing from the arch to the lettering.
    const shape = $('[data-morph-in]', loader);
    gsap
      .timeline()
      .from(shape, { opacity: 0, scale: 0.86, transformOrigin: '50% 50%', duration: 1 })
      .to(shape, { morphSVG: toName, duration: 1.5, ease: 'expo.inOut' }, '+=0.45')
      .from($$('.loader-ch, .loader-role', loader), { opacity: 0, y: 12, duration: 0.7, stagger: 0.12 }, '-=0.45')
      .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', onStart: () => setTimeout(done, 380), onComplete: () => (loader.remove(), root.classList.remove('first')) }, '+=0.55');
  });
}

/* ---------- the logo in the footer turns from name to mark and back while it is on screen ---------- */
function morphs() {
  if (reduced) return;
  $$('[data-morph-loop]').forEach((shape) => {
    const morph = gsap.to(shape, { morphSVG: toName, duration: 1, ease: 'none', paused: true }).progress(1); // rests as the name
    const tl = gsap
      .timeline({ repeat: -1, paused: true })
      .to(morph, { progress: 0, duration: 1.4, ease: 'expo.inOut' }, '+=1.6')
      .to(morph, { progress: 1, duration: 1.4, ease: 'expo.inOut' }, '+=2.2');
    ScrollTrigger.create({ trigger: shape, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
  });
}

/* ---------- the logo in the header: the mark becomes the name at the top of a page, and the mark again once you scroll ---------- */
function brand(ready) {
  $$('[data-brand]').forEach((link) => {
    const shape = $('[data-morph-brand]', link);
    const svg = shape.ownerSVGElement;
    const label = $('.brand-ch', link);
    if (reduced) {
      shape.setAttribute('d', MORPH[1]);
      gsap.set(svg, { xPercent: 0, x: 0 });
      gsap.set(label, { opacity: 1 });
      return;
    }
    const morph = gsap.to(shape, { morphSVG: toName, duration: 1, ease: 'none', paused: true }); // progress 0 = mark, 1 = name
    gsap.set(svg, { x: 0, xPercent: -36.33 }); // x: 0 clears the same shift set in CSS for the first paint
    let scrolled = scrollY > 140;
    let hover = false;
    let shown = null;
    const show = (name, delay = 0) => {
      if (name === shown) return;
      shown = name;
      gsap.to(morph, { progress: name ? 1 : 0, duration: 1.2, ease: 'expo.inOut', delay, overwrite: true });
      gsap.to(svg, { xPercent: name ? 0 : -36.33, duration: 1.2, ease: 'expo.inOut', delay, overwrite: true });
      gsap.to(label, { opacity: name ? 1 : 0, duration: name ? 0.6 : 0.3, delay: name ? delay + 0.7 : delay, overwrite: true });
    };
    const sync = (delay) => show(hover ? scrolled : !scrolled, delay);
    ready.then(() => sync(0.5));
    ScrollTrigger.create({ start: 140, end: 'max', onToggle: (st) => ((scrolled = st.isActive), shown !== null && sync()) });
    link.addEventListener('mouseenter', () => ((hover = true), sync()));
    link.addEventListener('mouseleave', () => ((hover = false), sync()));
  });
}

/* ---------- the journey: each drawing is inked in, lit and numbered as its chapter arrives ---------- */
function journey() {
  if (reduced) return;
  $$('.chap').forEach((chap) => {
    const strokes = $$('[data-draw] path, [data-draw] circle', chap);
    const glow = $('[data-glow]', chap);
    const ghost = $('[data-ghost]', chap);
    gsap
      .timeline({ scrollTrigger: { trigger: chap, start: 'top 82%', end: 'center 48%', scrub: 0.7 } })
      .fromTo(chap, { '--p': 0 }, { '--p': 1, ease: 'none', duration: 1 }, 0)
      .fromTo(strokes, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'power1.inOut', duration: 0.7, stagger: { amount: 0.5 } }, 0)
      .fromTo(glow, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, ease: 'power2.out', duration: 0.8 }, 0.3);
    gsap.fromTo(ghost, { xPercent: 22 }, { xPercent: -14, ease: 'none', scrollTrigger: { trigger: chap, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo($('[data-draw]', chap), { yPercent: 7 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: chap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

function transitions() {
  const sheet = $('.sheet');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    e.preventDefault();
    if (reduced) return (location.href = url.href);
    session('aa-leave', '1');
    gsap.fromTo(sheet, { yPercent: 101, y: 0 }, { yPercent: 0, duration: 0.7, ease: 'expo.inOut', onComplete: () => (location.href = url.href) });
  });
  // Coming back with the browser's back button restores the page as it was left: lift the sheet.
  addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(sheet, { yPercent: 101, y: 0 });
  });
}

/* ---------- header, mobile menu, margin folio ---------- */
function header() {
  const h = $('[data-header]');
  let last = 0;
  const onScroll = (y) => {
    if (root.classList.contains('menu-open')) return;
    if (Math.abs(y - last) < 6) return;
    h.classList.toggle('is-hidden', y > 300 && y > last);
    last = y;
  };
  lenis ? lenis.on('scroll', ({ scroll }) => onScroll(scroll)) : addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  const links = $$('nav a', menu);
  burger.addEventListener('click', () => {
    const open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    open ? lenis?.stop() : lenis?.start();
    if (open && !reduced) gsap.fromTo(links, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07, delay: 0.25 });
  });

  $('[data-to-top]')?.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0 })));
}

function folio() {
  const label = $('[data-folio-label]');
  const num = $('[data-folio-n]');
  $$('[data-folio]').forEach((s, i) => {
    const set = () => {
      label.textContent = s.dataset.folio;
      num.textContent = String(i).padStart(2, '0'); // matches the § numbers: the opening screen is 00
    };
    ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && set() });
  });
}

/* ---------- reveals ---------- */
function reveals(ready) {
  $$('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-in' });
    gsap.set(el, { visibility: 'visible' });
    gsap.set(split.lines, { yPercent: 108 });
    const play = () => gsap.to(split.lines, { yPercent: 0, duration: 1.25, stagger: 0.09 });
    if (el.hasAttribute('data-split-now')) ready.then(play);
    else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
  });

  const now = $$('[data-rise-now]');
  ready.then(() => gsap.to(now, { opacity: 1, y: 0, duration: 1, stagger: 0.08, delay: 0.25 }));
  ScrollTrigger.batch($$('[data-rise]').filter((el) => !now.includes(el)), { start: 'top 90%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }) });

  // Photographs open upward like a page being lifted.
  $$('[data-reveal]').forEach((el) => {
    const im = $('img', el);
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: 'top 86%', once: true } })
      .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' })
      .fromTo(im, { scale: 1.22 }, { scale: 1, duration: 1.8 }, 0);
  });

  // The opening statement is read word by word as it scrolls through the screen.
  $$('[data-scrub]').forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
    gsap.to($$('.w', el), { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: 0.5 } });
  });
}

/* ---------- hero ---------- */
function hero(ready) {
  const el = $('[data-hero]');
  if (!el || reduced) return;
  const photo = $('.hero-photo-in', el);
  ready.then(() => {
    gsap
      .timeline()
      .fromTo($$('.hero-title .ln > span', el), { yPercent: 112, y: 0 }, { yPercent: 0, duration: 1.4, stagger: 0.11 })
      .fromTo(photo, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
      .fromTo($('img', photo), { scale: 1.3 }, { scale: 1, duration: 2 }, 0.1)
      .fromTo($$('[data-hero-fade]', el), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.55);
  });

  // The lamp: a warm pool of light that drifts after the pointer.
  const glow = $('.hero-glow', el);
  el.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    gsap.to(glow, { '--gx': `${((e.clientX - r.left) / r.width) * 100}%`, '--gy': `${((e.clientY - r.top) / r.height) * 100}%`, duration: 1.4, ease: 'power3.out', overwrite: true });
  });

  gsap.to($('img', photo), { yPercent: 9, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to($('.hero-copy', el), { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- method: the five steps travel sideways while the section is pinned ---------- */
function steps() {
  const section = $('[data-steps]');
  if (!section || reduced) return;
  const track = $('[data-steps-track]', section);
  const bar = $('[data-steps-bar]', section);
  gsap.matchMedia().add('(min-width: 900px)', () => {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, onUpdate: (st) => gsap.set(bar, { scaleX: st.progress }) },
    });
  });
  gsap.matchMedia().add('(max-width: 899px)', () => {
    gsap.from($$('.step', section), { opacity: 0, y: 30, duration: 0.9, stagger: 0.1, scrollTrigger: { trigger: track, start: 'top 85%', once: true } });
  });
}

/* ---------- disclaimer (Bar Council of India) ---------- */
function disclaimer(ready) {
  const box = $('[data-disclaimer]');
  const key = 'aa-agree';
  let agreed = false;
  try {
    agreed = localStorage.getItem(key) === '1';
  } catch {}
  const open = () => {
    box.hidden = false;
    lenis?.stop();
    gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    gsap.fromTo($('.dc-card', box), { y: 40 }, { y: 0, duration: 0.8 });
    $('[data-disclaimer-agree]', box).focus({ preventScroll: true });
  };
  $('[data-disclaimer-agree]', box).addEventListener('click', () => {
    try {
      localStorage.setItem(key, '1');
    } catch {}
    gsap.to(box, { opacity: 0, duration: 0.35, onComplete: () => ((box.hidden = true), lenis?.start()) });
  });
  $$('[data-disclaimer-open]').forEach((b) => b.addEventListener('click', open));
  if (!agreed) ready.then(() => setTimeout(open, 900));
}

/* ---------- contact form ---------- */
function form() {
  const f = $('[data-form]');
  if (!f) return;
  const status = $('[data-form-status]', f);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = $$('[required]', f);
    fields.forEach((i) => i.classList.toggle('invalid', !i.value.trim()));
    const bad = fields.find((i) => !i.value.trim());
    if (bad) {
      status.textContent = 'Please fill in your name, mobile number and a short note.';
      return bad.focus();
    }
    const d = Object.fromEntries(new FormData(f));
    const text = `Name: ${d.name}\nMobile: ${d.phone}\nEmail: ${d.email || '-'}\nMatter: ${d.area}\n\n${d.message}`;
    if (site.formEndpoint) {
      status.textContent = 'Sending…';
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(r.status);
        f.reset();
        status.textContent = 'Thank you. Your note has reached the chambers.';
      } catch {
        status.textContent = 'The note could not be sent. Please try again in a moment.';
      }
    } else if (site.email) {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${d.area}`)}&body=${encodeURIComponent(text)}`;
      status.textContent = 'Your email app has opened with the note ready to send.';
    } else {
      status.textContent = 'Online enquiries are not open yet. The chambers’ phone and email will be listed on this page shortly.';
    }
  });
}

/* ---------- blogs: a uniform grid of posts; a click brings one to the front, a second click opens it ---------- */
// Each card is a fixed window onto the post's caption-free embed (326px wide), scaled to the card by --s.
const EMBED_W = 326;
function blogs() {
  const grid = $('[data-blog-grid]');
  if (!grid) return;
  const cards = $$('[data-blog-card]', grid);
  const pop = $('[data-blog-pop]');
  const popCard = $('[data-blog-pop-card]', pop);
  const frame = $('[data-blog-pop-frame]', pop);
  const link = $('[data-blog-pop-link]', pop);
  const kind = $('[data-blog-pop-kind]', pop);
  const fit = (el) => el.style.setProperty('--s', el.clientWidth / EMBED_W);
  const fitAll = () => $$('.blog-embed').forEach(fit);
  fitAll();
  new ResizeObserver(fitAll).observe(document.body);
  const lock = (on) => {
    root.style.overflow = on ? 'hidden' : '';
    on ? lenis?.stop() : lenis?.start();
  };
  const offset = (a, b) => ({ x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width });

  let from = null;
  const open = (card) => {
    from = card;
    $('[data-blog-pop-n]', pop).textContent = $('.blog-n', card).textContent;
    if (kind) kind.textContent = $('.blog-kind', card)?.textContent ?? '';
    link.href = card.dataset.url;
    frame.src = card.dataset.embed;
    pop.hidden = false;
    lock(true);
    fit($('.blog-embed', popCard));
    card.classList.add('is-source');
    if (reduced) return link.focus();
    gsap
      .timeline({ onComplete: () => link.focus({ preventScroll: true }) })
      .fromTo('.blog-pop-shade', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0)
      .fromTo(popCard, offset(card.getBoundingClientRect(), popCard.getBoundingClientRect()), { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.25)' }, 0)
      .fromTo('.blog-pop-close', { autoAlpha: 0, rotate: -90 }, { autoAlpha: 1, rotate: 0, duration: 0.5 }, 0.3)
      .fromTo('.blog-pop-cta', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.45);
  };
  const close = () => {
    if (pop.hidden) return;
    const card = from;
    const done = () => {
      pop.hidden = true;
      frame.removeAttribute('src');
      card.classList.remove('is-source');
      gsap.set([popCard, '.blog-pop-shade', '.blog-pop-close', '.blog-pop-cta'], { clearProps: 'all' });
      lock(false);
      card.focus({ preventScroll: true });
    };
    if (reduced) return done();
    gsap
      .timeline({ onComplete: done })
      .to('.blog-pop-close', { autoAlpha: 0, duration: 0.2 }, 0)
      .to(popCard, { ...offset(card.getBoundingClientRect(), popCard.getBoundingClientRect()), duration: 0.5, ease: 'power3.inOut' }, 0)
      .to('.blog-pop-shade', { autoAlpha: 0, duration: 0.4 }, 0.1);
  };
  cards.forEach((card) => {
    card.addEventListener('click', () => open(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(card);
      }
    });
  });
  $$('[data-blog-close]', pop).forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
  link.addEventListener('click', () => setTimeout(close, 300));

  // Filters (shown only when there are both posts and reels): cards leave, the rest slide in sideways.
  const chips = $$('[data-blog-filter]');
  const visible = () => cards.filter((c) => c.style.display !== 'none');
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      if (chip.classList.contains('is-on')) return;
      chips.forEach((c) => (c.classList.toggle('is-on', c === chip), c.setAttribute('aria-pressed', c === chip)));
      const k = chip.dataset.blogFilter;
      const apply = () => {
        cards.forEach((c) => (c.style.display = k === 'all' || c.dataset.kind === k ? '' : 'none'));
        if (!reduced) gsap.fromTo(visible(), { x: 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, clearProps: 'transform' });
        ScrollTrigger.refresh();
      };
      if (reduced) return apply();
      gsap.to(visible(), { x: -50, autoAlpha: 0, duration: 0.28, stagger: 0.02, ease: 'power2.in', onComplete: apply });
    })
  );

  // Entrance: each row slides in from the right, card after card.
  if (!reduced) {
    gsap.set(cards, { x: 110, autoAlpha: 0 });
    ScrollTrigger.batch(cards, { start: 'top 92%', once: true, onEnter: (els) => gsap.to(els, { x: 0, autoAlpha: 1, duration: 1, stagger: 0.08, clearProps: 'transform' }) });
  }
}

/* ---------- boot ---------- */
async function boot() {
  transitions();
  header();
  const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1800))]);
  const ready = intro();
  form();
  blogs();
  disclaimer(ready);
  await fonts;
  if (!reduced) {
    hero(ready);
    steps(); // the pinned section is set up before the triggers below it
    reveals(ready);
    journey();
    morphs();
  }
  brand(ready);
  folio();
  ScrollTrigger.refresh();
  $$('img[loading="lazy"]').forEach((im) => im.complete || im.addEventListener('load', () => ScrollTrigger.refresh(), { once: true }));
}
boot();
