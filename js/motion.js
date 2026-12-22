'use strict';
// Keeping what is on the screen on the screen: pictures made ready before their page, redraws that change only
// what differs, and pages, sheets and tokens that fade in and out rather than blink.

// ---- Pictures
// Fetched and unpacked in quiet moments, and held here so the browser holds them too. A page or a sheet then
// opens with its tokens on it, where each used to turn up on its own.
const pictures = new Map(); // address -> the picture
function fetchPicture(src) {
  if (pictures.has(src)) return Promise.resolve();
  const img = new Image();
  pictures.set(src, img);
  return new Promise((done) => {
    img.onload = () => { if (img.decode) img.decode().then(done, done); else done(); };
    img.onerror = () => { pictures.delete(src); done(); }; // asked for again the next time
    img.src = src;
  });
}
// The parts every token is made of first, then the characters: those of the game being played before the rest.
function warmPictures() {
  const parts = ['character_bg', 'reminder_bg', 'character_back', 'firstnight', 'othernight', 'setup', ...[1, 2, 3, 4, 5, 6, 7].map((n) => `count_${n}`)];
  const played = S.game ? script(S.game.edition).roles : [];
  const queue = [...parts.map((p) => `assets/tokens/${p}.webp`), `assets/velvet/${THEMES[S.theme].velvet}.webp`,
    ...Object.keys(EDITIONS).map(logo), ...new Set([...played, ...Object.keys(ROLES)].map((id) => art(id)))].filter((src) => !pictures.has(src));
  const next = () => { const src = queue.shift(); if (src) fetchPicture(src).then(next); };
  for (let i = 0; i < 4; i++) next(); // four at a time, so a tap's own requests are not kept waiting
}
// Pictures on a new page are painted with it, not a moment after. One still on its way fades in when it lands.
function steady(root) {
  for (const img of root.querySelectorAll('img')) img.decoding = 'sync';
  window.Legacy?.fit(root); // legacy.html alone: tools/legacy/shims.js
  return root;
}
function welcome(root) {
  if (!boardMotion) return;
  for (const img of root.querySelectorAll('img')) {
    if (!img.complete) img.addEventListener('load', () => img.animate([{ opacity: 0 }, { opacity: 1 }], 160), { once: true });
  }
}

// ---- Redraws in place
// Bring what is on the page to match a new drawing of it, changing only what differs. A seat that moves,
// grows or gains a mark keeps its pictures: taking them out and in again made an iPad fetch and unpack
// every one of them each time a list opened.
function matchAttributes(old, next, live) {
  for (const name of old.getAttributeNames()) if (!next.hasAttribute(name)) old.removeAttribute(name);
  for (const name of next.getAttributeNames()) {
    const value = next.getAttribute(name);
    if (old.getAttribute(name) === value) continue;
    old.setAttribute(name, value);
    if (name === 'value') old.value = value; // a box typed in no longer follows its attribute
    if (live && name === 'src' && old.classList.contains('art')) arrive(old, { opacity: 0.2 }); // another character in the same seat
  }
  if (old.type === 'checkbox') old.checked = next.checked;
}
function matchNode(old, next, live = false) {
  if (old.nodeName !== next.nodeName) { old.replaceWith(next); return; }
  if (old.nodeType !== Node.ELEMENT_NODE) { if (old.data !== next.data) old.data = next.data; return; }
  if (next.dataset.arc && old.dataset.arc === next.dataset.arc) return; // the same name on the same rim: only its id is new
  matchAttributes(old, next, live);
  matchChildren(old, next, live);
}
// Children are paired by their data-k, or else by what they are, in order: a reminder that goes takes nothing
// but itself, where pairing by place alone would redraw the seat after it. `live` is the board, whose
// tokens arrive and leave in view.
const kindOf = (node) => (node.nodeType !== Node.ELEMENT_NODE ? node.nodeName : node.dataset.k ?? `${node.nodeName}.${node.classList[0] ?? ''}`);
function matchChildren(old, next, live = false) {
  const pool = new Map();
  for (const node of [...old.childNodes]) {
    if (node.going) continue;
    const kind = kindOf(node);
    if (pool.has(kind)) pool.get(kind).push(node); else pool.set(kind, [node]);
  }
  const pairs = [...next.childNodes].map((node) => [pool.get(kindOf(node))?.shift(), node]);
  for (const rest of pool.values()) for (const node of rest) if (live) depart(node); else node.remove();
  const past = (node) => { while (node?.going) node = node.nextSibling; return node; };
  let at = past(old.firstChild);
  for (const [was, node] of pairs) {
    if (was) {
      if (was === at) at = past(at.nextSibling); else old.insertBefore(was, at);
      matchNode(was, node, live);
    } else {
      old.insertBefore(node, at);
      if (live && node.nodeType === Node.ELEMENT_NODE && node.matches(TOKENS)) arrive(node);
    }
  }
}

// ---- Tokens that come and go on the board
const TOKENS = '.rem, .shown, .ghost, .prep-badge, .face, .well > .token';
const arrive = (node, from = { opacity: 0, transform: 'scale(.6)' }) => { if (boardMotion) node.animate([from, { opacity: 1, ...(from.transform && { transform: 'none' }) }], { duration: 170, easing: 'cubic-bezier(.2,.72,.24,1)' }); };
function depart(node) {
  // One let go of over another seat is already there.
  if (!boardMotion || node.nodeType !== Node.ELEMENT_NODE || !node.matches(TOKENS) || node.classList.contains('dragging')) { node.remove(); return; }
  node.going = true;
  node.removeAttribute('data-rem'); // no longer there to be tapped
  node.style.pointerEvents = 'none';
  const gone = () => node.remove();
  node.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.6)' }], { duration: 140, easing: 'ease-in', fill: 'forwards' }).finished.then(gone, gone);
}

// ---- Pages and sheets
// What is leaving keeps its element, with its scroll and its scenery as they were, and fades above what
// comes: a fresh element takes its name. Nothing on it can be tapped or found any more.
function leaveBehind(old, name) {
  const fresh = document.createElement('div');
  fresh.id = name;
  for (const earlier of document.querySelectorAll(`.leaving.from-${name}`)) earlier.remove(); // two quick changes leave one behind
  if (old.contains(document.activeElement)) document.activeElement.blur();
  old.removeAttribute('id');
  old.setAttribute('aria-hidden', 'true');
  old.className = `leaving from-${name}`;
  old.before(fresh);
  const gone = () => old.remove();
  old.addEventListener('animationend', (e) => { if (e.target === old) gone(); });
  setTimeout(gone, 400); // a page out of sight runs no animation
  return fresh;
}
function turnPage(content) {
  if (app.firstChild && boardMotion && !document.hidden) { app = leaveBehind(app, 'app'); watchPage(); }
  app.replaceChildren(content);
  welcome(app);
}
function changeOverlay(content) {
  if (overlay.firstChild && boardMotion && !document.hidden) overlay = leaveBehind(overlay, 'overlay');
  overlay.replaceChildren(content);
  welcome(overlay);
}
