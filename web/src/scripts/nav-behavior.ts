// Minimal vanilla-JS progressive enhancement for the global shell.
// No framework, no state library -- <details> and <dialog> do almost
// all of the work natively (open/close, keyboard activation on
// <summary>, and for <dialog>: focus trapping, Escape-to-close, and
// returning focus to the invoker). This script only adds the handful
// of things neither element provides on its own:
//
//   1. Exclusive mega menus  -- opening one closes the others.
//   2. Click-outside-closes  -- for mega menus and the language switcher
//      (native <details> has no such behaviour).
//   3. Escape closes any open <details class="js-dismissible">
//      (native <dialog> already closes on Escape by itself).
//   4. Mobile nav open/close via <dialog>.showModal()/.close(), plus a
//      belt-and-braces scroll lock.
//   5. A subtle sticky-header shadow state after the page scrolls past
//      a 1px sentinel -- via IntersectionObserver, not a scroll listener.
//
// Deliberate discipline against the "[hidden] vs. CSS display" bug
// class flagged in docs/NAVIGATION.md: nothing here ever sets
// `element.style.display` or toggles a `.u-hidden`-style class on
// these elements. Visibility is controlled ONLY by the `open` attribute
// (<details>, <dialog>) -- see web/src/styles/navigation.css, where
// every panel's `display` is declared exclusively inside a
// `[open] > .panel` / `dialog[open]` selector, never on the bare class.

import { animate } from 'motion';

function closeDismissibles(except?: HTMLDetailsElement) {
  document.querySelectorAll<HTMLDetailsElement>('details.js-dismissible[open]').forEach((el) => {
    if (el !== except) el.open = false;
  });
}

function initMegaMenus() {
  const megaMenus = document.querySelectorAll<HTMLDetailsElement>('details.js-dismissible');
  if (!megaMenus.length) return;

  megaMenus.forEach((el) => {
    el.addEventListener('toggle', () => {
      if (el.open) closeDismissibles(el);
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    const openOnes = document.querySelectorAll<HTMLDetailsElement>('details.js-dismissible[open]');
    openOnes.forEach((el) => {
      if (!el.contains(target)) el.open = false;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openOne = document.querySelector<HTMLDetailsElement>('details.js-dismissible[open]');
    if (!openOne) return;
    event.stopPropagation();
    const summary = openOne.querySelector('summary');
    openOne.open = false;
    (summary as HTMLElement | null)?.focus();
  });
}

// 6. Mouse users open the section menus by pointing at them; a click or the
//    keyboard still works and pins the menu until it is dismissed.
// 7. One white card moves and resizes from menu to menu (after the shared
//    viewport idea of "Navigation Menu", Animate UI / Radix; no code copied).
function initSectionMenus() {
  const bar = document.querySelector<HTMLElement>('[data-nav-bar]');
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('.desktop-nav__dropdown')];
  if (!bar || !menus.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const card = document.createElement('span');
  card.className = 'nav-card';
  card.setAttribute('aria-hidden', 'true');
  bar.append(card);
  bar.classList.add('has-nav-card');
  let last: HTMLDetailsElement | null = null;

  const settle = (open: HTMLDetailsElement, glide: boolean) => {
    const panel = open.querySelector<HTMLElement>('.desktop-nav__panel')!;
    const from = bar.getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    // Keep a panel near the edge of a narrow window inside it.
    const over = Math.max(0, box.right - innerWidth + 12) - Math.max(0, 12 - box.left);
    panel.style.marginLeft = over ? `${-over}px` : '';
    const to = { x: box.left - over - from.left, y: box.top - from.top, width: box.width, height: box.height };
    animate(card, to, glide && !reduced ? { type: 'spring', stiffness: 380, damping: 36 } : { duration: 0 });
    animate(card, { opacity: 1 }, { duration: reduced ? 0 : 0.18 });
  };

  menus.forEach((menu, index) => {
    const item = menu.closest<HTMLElement>('.desktop-nav__item')!;
    const summary = menu.querySelector('summary')!;
    const panel = menu.querySelector<HTMLElement>('.desktop-nav__panel')!;
    let byPointer = false;
    let timer = 0;

    menu.addEventListener('toggle', () => {
      if (menu.open) {
        const before = last && last !== menu ? menus.indexOf(last) : -1;
        panel.style.setProperty('--nav-from', before < 0 ? '0px' : `${Math.sign(index - before) * 48}px`);
        panel.style.setProperty('--nav-drop', before < 0 ? '-10px' : '0px');
        panel.style.marginLeft = '';
        settle(menu, before >= 0);
        last = menu;
      } else {
        byPointer = false;
        if (!menus.some((other) => other.open)) {
          last = null;
          animate(card, { opacity: 0 }, { duration: reduced ? 0 : 0.14 });
        }
      }
    });
    summary.addEventListener('click', (event) => {
      clearTimeout(timer);
      // Already open from pointing at it: the click pins it, it does not close it.
      if (menu.open && byPointer) { event.preventDefault(); byPointer = false; }
    });
    item.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if (menu.open) return;
      timer = window.setTimeout(() => { closeDismissibles(menu); byPointer = true; menu.open = true; }, menus.some((other) => other.open) ? 60 : 130);
    });
    item.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if (menu.open && byPointer) timer = window.setTimeout(() => { if (byPointer && !panel.contains(document.activeElement)) menu.open = false; }, 260);
    });
  });

  // The bar narrows as the page scrolls; an open card follows it.
  new ResizeObserver(() => { const open = menus.find((menu) => menu.open); if (open) settle(open, false); }).observe(bar);
}

function initMobileNav() {
  const dialog = document.querySelector<HTMLDialogElement>('#mobile-nav');
  if (!dialog) return;
  const openButtons = document.querySelectorAll<HTMLButtonElement>('[data-open-mobile-nav]');
  const closeButtons = dialog.querySelectorAll<HTMLButtonElement>('[data-close-mobile-nav]');

  const lockScroll = () => document.documentElement.style.setProperty('overflow', 'hidden');
  const unlockScroll = () => document.documentElement.style.removeProperty('overflow');

  openButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      closeDismissibles();
      dialog.showModal();
      lockScroll();
    })
  );

  closeButtons.forEach((btn) => btn.addEventListener('click', () => dialog.close()));

  dialog.addEventListener('close', unlockScroll);

  // Native <dialog> Escape-to-close and focus trap/return already work;
  // this only ensures the scroll lock is released for every close path.
}

function initStickyHeader() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
  if (!header || !sentinel || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

initMegaMenus();
initSectionMenus();
initMobileNav();
initStickyHeader();
