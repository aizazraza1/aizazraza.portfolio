import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

window.__ready = true;
const root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const motion = root.classList.contains('motion');
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
let lenis;

/* ---------- works with or without motion ---------- */
const menuButton = $('.menu-button'), menu = $('#menu');
const setMenu = (open) => {
  menu.hidden = !open;
  menuButton.textContent = open ? 'Close' : 'Menu';
  menuButton.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open && motion) gsap.from('#menu li', { yPercent: 60, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
};
menuButton.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && !menu.hidden && (setMenu(false), menuButton.focus()));

for (const b of $$('[data-filter]')) b.addEventListener('click', () => {
  $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  const items = $$('[data-type]');
  items.forEach((i) => { i.hidden = b.dataset.filter !== 'All' && i.dataset.type !== b.dataset.filter; });
  if (motion) {
    ScrollTrigger.refresh();
    gsap.fromTo(items.filter((i) => !i.hidden), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out', clearProps: 'transform' });
  }
});

const form = $('#contact-form');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = $('button', form), status = $('.form-status', form);
  button.disabled = true; status.textContent = 'Sending…';
  try {
    const r = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (!r.ok) throw new Error(r.status);
    form.reset(); status.textContent = 'Message sent. I’ll reply by email.';
  } catch {
    status.textContent = `The message didn’t send. Write to me at ${status.dataset.email} or on WhatsApp.`;
  }
  button.disabled = false;
});

// Before and after slider.
for (const c of $$('.compare, .figma-live')) $('input', c).addEventListener('input', (e) => c.style.setProperty('--x', `${e.target.value}%`));

// Case study films play while they are on screen. With reduced motion they keep the browser controls instead.
if (motion) for (const f of $$('.film')) {
  const v = $('video', f), b = $('.film-toggle', f);
  let paused = false;
  v.controls = false; b.hidden = false;
  new IntersectionObserver(([e]) => { e.isIntersecting && !paused ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.35 }).observe(v);
  b.addEventListener('click', () => { paused = !paused; b.textContent = paused ? 'Play' : 'Pause'; paused ? v.pause() : v.play(); });
}

// Tells the home page to skip its loader when the visitor is already on the site.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (a && a.origin === location.origin && a.pathname !== location.pathname && !e.metaKey && !e.ctrlKey) try { sessionStorage.setItem('inside', '1'); } catch {}
});

// The clicked project screen becomes the top of its case study.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-study]');
  if (!a) return;
  const desk = $('.desk', a.closest('.project, .next, .stage') ?? a);
  if (!desk || e.metaKey || e.ctrlKey) return;
  $$('.desk').forEach((d) => { d.style.viewTransitionName = 'none'; });
  desk.style.viewTransitionName = 'screen';
});

/* ---------- motion ---------- */
if (motion) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'power4.out' });

  if (mouse) {
    lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const fonts = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  fonts.then(() => { scrollMotion(); root.classList.contains('loading') ? loader() : intro(); });
}

function intro(delay = 0) {
  const tl = gsap.timeline({ delay });
  const lines = $$('.hero .l');
  gsap.set(lines, { visibility: 'visible' });
  const text = SplitText.create(lines, { type: 'lines', mask: 'lines', linesClass: 'ln' });
  // Room for descenders inside the masks.
  text.masks.forEach((m) => { m.style.paddingBottom = '.18em'; m.style.marginBottom = '-.18em'; });
  tl.from(text.lines, { yPercent: 125, duration: 0.9, stagger: 0.08, onComplete: () => text.revert() }, 0);
  const row = $$('.intro > *');
  if (row.length) tl.fromTo(row, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, clearProps: 'transform' }, 0.35);
  const split = $('.figma-live');
  if (split) {
    // Opens as a Figma layout, then the finished page is wiped in.
    const x = { v: 100 }, set = () => split.style.setProperty('--x', `${x.v}%`);
    set();
    tl.fromTo(split, { autoAlpha: 1, y: () => innerHeight * 0.4 }, { y: 0, duration: 1, clearProps: 'transform' }, 0.35);
    tl.from('.pick', { opacity: 0, duration: 0.3, ease: 'none' }, 1);
    tl.to(x, { v: innerWidth < 700 ? 50 : 38, duration: 1.5, ease: 'power3.inOut', onUpdate: set, onComplete: () => follow(split, x, set) }, 1.35);
  }
  return tl;
}

// The line between the Figma layout and the live site follows the pointer.
function follow(split, x, set) {
  const input = $('input', split);
  input.value = x.v;
  if (!mouse) return;
  const to = gsap.quickTo(x, 'v', { duration: 0.5, ease: 'power3.out', onUpdate: set });
  split.addEventListener('pointermove', (e) => { const r = split.getBoundingClientRect(); to(gsap.utils.clamp(2, 98, ((e.clientX - r.left) / r.width) * 100)); });
  input.addEventListener('input', () => to(+input.value));
}

function loader() {
  lenis?.stop();
  const page = $('.page'), frame = $('.loader-frame'), name = $('.loader p');
  const box = { w: 0, h: 0 }, W = innerWidth, H = innerHeight;
  const draw = () => {
    frame.style.width = `${box.w}px`; frame.style.height = `${box.h}px`;
    const x = Math.max(0, (W - box.w) / 2), y = Math.max(0, (H - box.h) / 2);
    page.style.clipPath = box.open ? `inset(${y}px ${x}px calc(100% - ${H - y}px) ${x}px)` : 'inset(50%)';
  };
  const chars = SplitText.create(name, { type: 'chars', mask: 'chars' });
  gsap.set(name, { opacity: 1 });
  const r = document.createRange(); r.selectNodeContents(name); const nb = r.getBoundingClientRect();
  gsap.timeline({ onComplete: () => { root.classList.remove('loading'); page.style.clipPath = ''; lenis?.start(); ScrollTrigger.refresh(); } })
    .to(box, { w: Math.min(nb.width + W * 0.06, W - 24), h: nb.height + 40, duration: 0.6, ease: 'power3.inOut', onUpdate: draw }, 0)
    .from(chars.chars, { yPercent: 115, duration: 0.6, stagger: 0.025 }, 0.25)
    .to(name, { opacity: 0, duration: 0.2, ease: 'none' }, 1.4)
    .call(() => { box.open = true; intro(0.3); }, null, 1.45)
    .to(box, { w: W + 40, h: H + 40, duration: 0.75, ease: 'power4.inOut', onUpdate: draw }, 1.45);
}

function scrollMotion() {
  // Project frames open from the bottom up.
  for (const c of $$('.cover')) {
    gsap.fromTo(c, { clipPath: 'inset(100% 0 0 0 round 6px)' }, { clipPath: 'inset(0% 0 0 0 round 6px)', duration: 0.9, clearProps: 'clipPath', scrollTrigger: { trigger: c.parentElement, start: 'top 88%', once: true } });
    gsap.fromTo($('.desk', c), { scale: 1.12 }, { scale: 1, duration: 1.2, clearProps: 'scale', scrollTrigger: { trigger: c.parentElement, start: 'top 88%', once: true } });
  }
  // Hover scrolls the site inside the frame. On touch it plays when centred.
  for (const p of $$('.cover')) {
    if (mouse) { p.addEventListener('pointerenter', () => p.classList.add('play')); p.addEventListener('pointerleave', () => p.classList.remove('play')); }
    else ScrollTrigger.create({ trigger: p, start: 'center 62%', end: 'center 25%', toggleClass: 'play' });
  }
  for (const c of $$('.shot, .compare')) {
    gsap.fromTo(c, { clipPath: 'inset(100% 0 0 0 round 6px)' }, { clipPath: 'inset(0% 0 0 0 round 6px)', duration: 0.9, clearProps: 'clipPath', scrollTrigger: { trigger: c.parentElement.matches('figure, li') ? c.parentElement : c, start: 'top 90%', once: true } });
  }
  const caseCover = $('.case-cover');
  if (caseCover && innerWidth > 699) gsap.fromTo($('.mob', caseCover), { yPercent: 14 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: caseCover, start: 'top bottom', end: 'bottom top', scrub: true } });
  header(); if (mouse) label();
  // Home projects stack: the one underneath steps back while the next one covers it.
  const stages = $$('.stage');
  stages.forEach((st, i) => {
    const screen = $('.stage-screen', st);
    gsap.from(screen, { y: () => innerHeight * 0.22, ease: 'none', scrollTrigger: { trigger: st, start: 'top bottom', end: 'top top', scrub: true } });
    if (stages[i + 1]) gsap.to($('.stage-in', st), { scale: 0.93, opacity: 0.35, transformOrigin: '50% 30%', ease: 'none', scrollTrigger: { trigger: stages[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
    if (mouse) { screen.addEventListener('pointerenter', () => screen.classList.add('play')); screen.addEventListener('pointerleave', () => screen.classList.remove('play')); }
  });
  // Each problem gets crossed out, then the fix comes up.
  for (const li of $$('.problems li')) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 72%', once: true } });
    tl.fromTo($('h3 span', li), { '--s': '0%' }, { '--s': '100%', duration: 0.8, ease: 'power3.inOut' }).to($('h3', li), { opacity: 0.45, duration: 0.4, ease: 'none' }, 0.5).from($('p', li), { opacity: 0, y: 14, duration: 0.5, ease: 'power3.out' }, 0.55);
  }
  // One sentence holds the whole screen and lights up word by word as you scroll.
  for (const el of $$('[data-read]')) {
    const s = SplitText.create(el, { type: 'words' });
    gsap.timeline({ scrollTrigger: { trigger: el.closest('.read'), start: 'top 45%', end: 'bottom bottom', scrub: 0.4 } })
      .fromTo(s.words, { opacity: 0.13 }, { opacity: 1, duration: 1, stagger: 0.55, ease: 'none' })
      .to({}, { duration: 1.6 });
  }
  for (const el of $$('[data-words]')) {
    const s = SplitText.create(el, { type: 'words' });
    const c = getComputedStyle(el);
    gsap.fromTo(s.words, { color: c.getPropertyValue('--w0') || '#55544f' }, { color: c.getPropertyValue('--w1') || '#f6f5f2', stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } });
  }
  for (const el of $$('[data-letters]')) {
    const s = SplitText.create(el, { type: 'chars', mask: 'chars' });
    gsap.from(s.chars, { yPercent: 105, duration: 0.9, stagger: 0.04, scrollTrigger: { trigger: el, start: 'top 95%', once: true } });
  }
  for (const d of $$('.faq details')) {
    const body = $('.answer', d);
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      const closing = d.open && !d.classList.contains('closing');
      gsap.killTweensOf(body);
      if (!closing) { d.open = true; d.classList.remove('closing'); } else d.classList.add('closing');
      gsap.fromTo(body, { height: closing ? body.offsetHeight : (body.style.height ? body.offsetHeight : 0) }, { height: closing ? 0 : 'auto', duration: 0.35, ease: 'power3.out', onComplete: () => { if (closing) { d.open = false; d.classList.remove('closing'); } body.style.height = ''; ScrollTrigger.refresh(); } });
    });
  }
}

// The menu slides away on the way down and comes back on the way up.
function header() {
  const bar = $('.bar');
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - last) < 6) return;
    bar.classList.toggle('away', y > last && y > 160);
    bar.classList.toggle('back', y > 160);
    last = y;
  }, { passive: true });
  bar.addEventListener('focusin', () => bar.classList.remove('away'));
}

// "Case study" follows the pointer over projects that have one.
function label() {
  const covers = $$('a.cover, .next .cover');
  if (!covers.length) return;
  const el = document.createElement('div');
  el.className = 'follow'; el.textContent = 'Case study'; el.setAttribute('aria-hidden', 'true');
  document.body.append(el);
  const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' }), y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
  for (const c of covers) {
    c.addEventListener('pointerenter', (e) => { x(e.clientX, e.clientX); y(e.clientY, e.clientY); el.classList.add('on'); });
    c.addEventListener('pointerleave', () => el.classList.remove('on'));
  }
  addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); }, { passive: true });
  addEventListener('scroll', () => { if (!covers.some((c) => c.matches(':hover'))) el.classList.remove('on'); }, { passive: true });
}
