'use strict';
// Routing, rendering, and the listeners that wire the page together. Loaded last.

function route() {
  const [name = '', arg = '', extra = ''] = location.hash.replace(/^#\/?/, '').split('/');
  if (name === 'new') return { name: arg ? 'setup' : 'new', arg };
  if (name === 'scripts') return { name: arg ? 'script' : 'scripts', arg };
  if (name === 'compose') return { name: 'compose', arg, extra };
  if (name === 'sheet') return { name: 'sheet', arg, extra };
  return { name: ['game', 'draw', 'history', 'settings'].includes(name) ? name : 'home', arg };
}
const VIEWS = { draw: drawView, compose: composeView, home: homeView, new: chooseView, setup: newGameView, scripts: scriptsView, script: scriptView, history: historyView, settings: settingsView, game: boardView, sheet: sheetView };

// Measure after rendering so long names and additional menu items are accounted for.
function positionMenu() {
  const menu = overlay.querySelector('.menu');
  if (!menu) return;
  const { left, top, width, height } = safeViewport();
  const anchor = app.querySelector(S.ui.menu ? `[data-seat="${S.ui.menu.seat}"]` : '.corner.tr');
  if (!anchor) return;
  const rect = anchor.getBoundingClientRect();
  const maxX = left + width - menu.offsetWidth - 8;
  const maxY = top + height - menu.offsetHeight - 8;
  const x = S.ui.menu ? (rect.right + 6 <= maxX ? rect.right + 6 : rect.left - menu.offsetWidth - 6) : rect.right - menu.offsetWidth;
  const y = S.ui.menu ? (rect.top <= maxY ? rect.top : rect.bottom - menu.offsetHeight) : rect.bottom + 4;
  menu.style.left = Math.max(left + 8, Math.min(maxX, x)) + 'px';
  menu.style.top = Math.max(top + 8, Math.min(maxY, y)) + 'px';
}

// Moving scenery redraws much of the screen for every frame. It stands still where it can't be placed (no
// container units: iPadOS 15 and older) and, once watched for a moment, where the device can't keep up.
const canMove = !!window.CSS?.supports?.('width', '1cqw');
let still = !canMove, watching = false;
const moving = () => S.animate && !still;
function watchFrames() {
  if (watching || !moving() || !app.querySelector('[data-scenery]')) return;
  watching = true;
  const gaps = [];
  let last = 0;
  const frame = (now) => {
    if (document.hidden) { watching = false; return; } // a hidden page draws no frames: look again later
    if (last) gaps.push(now - last);
    last = now;
    if (gaps.length < 60) { requestAnimationFrame(frame); return; }
    // The middle one, so a busy moment isn't taken for a slow device. Under 40 frames a second is.
    if (gaps.sort((a, b) => a - b)[30] > 25) { still = true; document.documentElement.dataset.animate = false; }
  };
  setTimeout(() => requestAnimationFrame(frame), 1200); // past the first pictures
}

const rowId = row => row?.dataset.act ?? row?.dataset.focus;

// Animate the drawer and repositioned seats unless the device requests reduced motion.
const boardMotion = typeof Element.prototype.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAPER_SLIDE = { duration: 220, easing: 'cubic-bezier(.2,.72,.24,1)' };
// A paper that has stepped away while a player is chosen counts as put away.
const paperWidth = (drawer) => (drawer && getComputedStyle(drawer).visibility !== 'hidden' ? drawer.getBoundingClientRect().width : 0);
const pieceName = (el) => (el.dataset.seat !== undefined ? `s${el.dataset.seat}` : `r${el.dataset.rem}`);
function boardPlaces(measureSeats) {
  const drawer = app.querySelector('.rail .drawer:not([inert])'); // not a paper already on its way out
  const centre = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; };
  return { drawer, width: paperWidth(drawer),
    tokens: measureSeats && new Map(Array.from(app.querySelectorAll('.ring [data-seat], .ring [data-rem]'), (el) => { const at = centre(el); at.name = pieceName(el); return [el, at]; })) };
}
function moveBoard(before) {
  const rail = app.querySelector('.rail'), drawer = rail?.querySelector('.drawer');
  const width = paperWidth(drawer), u = uiScale(); // the paper is drawn at the interface's scale, so it moves in its pixels
  if (rail && Math.abs(width - before.width) > 1) {
    const away = [{ transform: 'none', visibility: 'visible' }, { transform: `translateX(${before.width / u}px)`, visibility: 'visible' }];
    if (!width && !drawer) {
      // Shut: the paper that was there rides back in with its tabs, then is gone.
      const ghost = before.drawer; ghost.setAttribute('inert', ''); ghost.style.width = `${before.width / u}px`; ghost.style.flex = 'none';
      rail.append(ghost); rail.classList.add('open');
      const done = () => { ghost.remove(); if (!rail.querySelector('.drawer')) rail.classList.remove('open'); };
      rail.animate(away, PAPER_SLIDE).finished.then(done, done);
    } else if (!width) rail.animate(away, PAPER_SLIDE);
    else if (!before.width) rail.animate([{ transform: `translateX(${width / u}px)` }, { transform: 'none' }], PAPER_SLIDE);
    else drawer.animate([{ width: `${before.width / u}px` }, { width: `${width / u}px` }], PAPER_SLIDE); // from one stop to the other
  }
  if (!before.tokens) return;
  // A piece still on the board is known by itself; on a board drawn anew, by its name.
  const kept = [...before.tokens.keys()].some((el) => el.isConnected), byName = new Map([...before.tokens.values()].map((at) => [at.name, at]));
  const moves = [], pieces = app.querySelectorAll('.ring [data-seat], .ring [data-rem]');
  for (const el of pieces) el.slide?.cancel(); // one still sliding is measured where it is going
  for (const el of pieces) {
    const was = kept ? before.tokens.get(el) : byName.get(pieceName(el));
    if (!was) continue;
    const r = el.getBoundingClientRect(), dx = was.x - (r.left + r.width / 2), dy = was.y - (r.top + r.height / 2), k = r.width ? was.w / r.width : 1;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1 || Math.abs(k - 1) > 0.01) moves.push({ el, dx, dy, k });
  }
  for (const { el, dx, dy, k } of moves) {
    el.slide = el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${k})` }, { transform: 'none' }], PAPER_SLIDE);
  }
}

// Only the two rows around an open action usually change. Preserve matching
// rows at either end, including their decoded character images.
function updateDrawer(current, next) {
  const rows = [...current.children], replacements = [...next.children];
  let start = 0, end = rows.length, stop = replacements.length;
  while (start < end && start < stop && rows[start].isEqualNode(replacements[start])) start++;
  while (end > start && stop > start && rows[end - 1].isEqualNode(replacements[stop - 1])) { end--; stop--; }
  for (const row of rows.slice(start, end)) row.remove();
  for (const row of replacements.slice(start, stop)) current.insertBefore(row, rows[end] ?? null);
}

function updateBoard(ring, next) {
  const rim = ring.querySelector('.ring'), nextRing = next.querySelector('.ring-scroll'), nextRim = nextRing.querySelector('.ring');
  matchAttributes(ring, nextRing);
  matchAttributes(rim, nextRim);
  for (const group of [...nextRim.children]) matchNode(rim.children[group.dataset.group], group, true);
  nextRing.remove();
  const board = ring.parentElement;
  if (board.className !== next.className) board.className = next.className;
  if (board.style.cssText !== next.style.cssText) board.style.cssText = next.style.cssText;
  const controls = [...board.children].slice(1);
  const replacements = [...next.children];
  for (const [i, el] of replacements.entries()) {
    const old = controls[i];
    if (!old) { board.append(el); continue; }
    if (!el.querySelector('input') && old.isEqualNode(el)) continue;
    if (el.matches('.rail.open') && old.className === el.className && !old.querySelector('[inert]') &&
        el.querySelector('.drawer-head')?.isEqualNode(old.querySelector('.drawer-head')) &&
        old.querySelector('.tabs').isEqualNode(el.querySelector('.tabs'))) {
      updateDrawer(old.querySelector('.drawer-body'), el.querySelector('.drawer-body'));
    } else if (el.matches('.rail') || old.classList[0] !== el.classList[0]) old.replaceWith(el);
    else matchNode(old, el, true);
  }
  for (const el of controls.slice(replacements.length)) el.remove();
  updateHighlights(ring);
}

let renderedWidth = 0, renderedHeight = 0; // the size the page was last drawn for
// On the same page and theme only the changing part is replaced, so the scenery keeps moving.
function render() {
  const r = route();
  renderedWidth = screenWidth(); renderedHeight = screenHeight();
  const root = document.documentElement, scale = String(uiScale());
  if (root.style.getPropertyValue('--ui') !== scale) root.style.setProperty('--ui', scale);
  if (root.dataset.theme !== S.theme) root.dataset.theme = S.theme;
  if (root.dataset.animate !== String(moving())) root.dataset.animate = moving();
  const tpl = document.createElement('template');
  const key = `${location.hash}|${S.theme}`;
  const samePage = app.dataset.key === key;
  const oldRing = r.name === 'game' && samePage && app.querySelector('.ring-scroll');
  tpl.innerHTML = r.name === 'game' ? boardView(oldRing) : VIEWS[r.name](r.arg, r.extra);
  if (!tpl.content.firstChild) return; // there is no such page now: it has sent us to another
  steady(tpl.content);
  const keepRing = oldRing && S.game && (lastFrame.reuseRing || oldRing.faceUp && lastFrame.faceUp && oldRing.seatKeys.length === S.game.seats.length);
  const seatsChanged = !keepRing || !!tpl.content.querySelector('.seat-group');
  let swapped = false;
  const oldDrawer = app.querySelector('.drawer-body');
  const oldList = oldDrawer?.dataset.list;
  const oldId = rowId(oldDrawer?.querySelector('.ref.open'));
  const nextId = rowId(tpl.content.querySelector('.ref.open'));
  const anchor = nextId && oldDrawer?.querySelector(`[data-act="${nextId}"], [data-focus="${nextId}"]`);
  const anchorY = anchor && anchor.getBoundingClientRect().top - oldDrawer.getBoundingClientRect().top;
  const drawerTop = oldDrawer?.scrollTop ?? 0;
  const openSections = Array.from(oldDrawer?.querySelectorAll('details[open]') ?? [], el => el.className);
  const ringTop = app.querySelector('.ring-scroll')?.scrollTop ?? 0;
  const places = boardMotion && oldRing && (seatsChanged || oldList !== S.ui.drawer) ? boardPlaces(seatsChanged) : null;
  if (keepRing) {
    // Keep SVG paths, decoded art and the scroll position mounted.
    updateBoard(oldRing, tpl.content.querySelector('.board-ui'));
    swapped = true;
  } else if (samePage) {
    for (const sel of ['.head-bar', 'main.col', '.board-ui', '.draw-ui']) {
      const a = app.querySelector(sel), b = tpl.content.querySelector(sel);
      if (!a || !b) continue;
      if (sel === 'main.col' || sel === '.head-bar') matchNode(a, b); else a.replaceWith(b);
      swapped = true;
    }
    if (!swapped) matchNode(app.firstElementChild, tpl.content.firstElementChild);
  } else turnPage(tpl.content);
  const drawer = app.querySelector('.drawer-body');
  if (swapped && drawer && drawer.dataset.list === oldList) {
    if (oldId === nextId) {
      for (const section of drawer.querySelectorAll('details')) section.open = openSections.includes(section.className);
    }
    drawer.scrollTop = drawerTop;
    // Keep the tapped row in place when the previous one collapses above it.
    // For a low row or Done · next, leave enough room to read its first lines.
    const row = drawer.querySelector('.ref.open');
    if (row && oldId !== nextId && anchor) {
      const y = row.getBoundingClientRect().top - drawer.getBoundingClientRect().top;
      const limit = Math.max(0, drawer.clientHeight - 180);
      drawer.scrollTop += y - Math.max(0, Math.min(anchorY, limit));
      row.focus({ preventScroll: true });
    }
  }
  const ring = app.querySelector('.ring-scroll');
  if (ring) {
    if (!keepRing) ring.scrollTop = ringTop;
    ring.seatKeys = lastFrame.seatKeys;
    ring.ringKey = lastFrame.ringKey;
    ring.faceUp = lastFrame.faceUp;
  }
  if (places && swapped) moveBoard(places);
  // The board itself survives a redraw, so its state classes are kept in step here.
  const board = app.querySelector('.board');
  if (board) { board.classList.toggle('revealing', !!S.ui.revealing); board.classList.toggle('hiding', !!S.game?.hidden); }
  const cards = app.querySelector('.home-cover .cards');
  if (cards) cards.style.setProperty('--fan-scale', Math.min(cards.clientWidth / 250, cards.clientHeight / 185));
  fitAbilityTokens(app);
  mountBag();
  animateFlip();
  if (!samePage) app.dataset.key = key;
  renderOverlay();
  watchFrames();
}

// What an overlay is, so that the same one drawn again is brought up to date where it stands.
const overlayKind = (root) => root.querySelector('.sheet-window')?.getAttribute('aria-label') ?? root.querySelector('.card-view, .menu')?.className ?? '';
function renderOverlay() {
  const tpl = document.createElement('template');
  tpl.innerHTML = overlayView();
  steady(tpl.content);
  const kind = overlayKind(tpl.content), same = !!kind && overlayKind(overlay) === kind;
  if (same) {
    if (overlay.querySelector('.sheet-window.stay')) tpl.content.querySelector('.sheet-window').classList.add('stay');
    matchChildren(overlay, tpl.content);
  } else if (kind || overlay.firstChild) changeOverlay(tpl.content);
  app.querySelector('.board-scene')?.classList.toggle('resting', !!overlay.querySelector('.scrim:not(.clear), .card-view'));
  if (!kind) return;
  positionMenu();
  if (overlay.querySelector('.wiki-lists')) wikiPrebuild();
  const after = overlay.querySelector('.sheet-window');
  if (after && !same && S.ui.sheet?.returning) {
    after.classList.add('stay');
    const body = after.querySelector('.sheet-body');
    if (body) body.scrollTop = S.ui.sheet.scroll ?? 0;
    delete S.ui.sheet.returning;
  }
  if (after && S.ui.sheet?.jump !== undefined) { const body = after.querySelector('.sheet-body'); if (body) body.scrollTop = S.ui.sheet.jump; delete S.ui.sheet.jump; }
  overlay.querySelector('input.field:not(.nofocus)')?.focus();
  const edit = overlay.querySelector('[data-cardedit]');
  if (edit) { growCard(edit); edit.focus(); edit.setSelectionRange(edit.value.length, edit.value.length); }
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-cardedit]')) return; // typing on a card does not close it
  // As in the original, a tap on the board puts away a paper that lies over the seats. A plain tap
  // on a seat, the reason to reach past the paper, still opens that seat's menu; any other tap only
  // puts the paper away, so one meant for that never takes a reminder off.
  if (lastFrame?.covering && S.ui.drawer && route().name === 'game' && !S.ui.placing && !S.ui.choosing && !overlay.innerHTML.trim()
    && e.target.closest('.board') && !e.target.closest('.rail, .board-block, .bluffs, .action-card, .place-banner')) {
    S.ui.drawer = null; S.ui.action = null; S.ui.focus = null;
    if (!e.target.closest('.ring [data-seat]')) { render(); return; }
  }
  const go = e.target.closest('[data-go]');
  if (go) { location.hash = go.dataset.go; return; }
  const t = e.target.closest('[data-a],[data-unlog],[data-actpick],[data-remsize],[data-focus],[data-act],[data-actshow],[data-actwords],[data-actseat],[data-actchoose],[data-pickshow],[data-place],[data-unplace],[data-seeas],[data-compose],[data-pick],[data-seat],[data-rem],[data-tab],[data-focus],[data-setrole],[data-addrem],[data-bluff],[data-showrole],[data-words],[data-winner],[data-pick-theme],[data-wiki],[data-wikied],[data-wikiopen],[data-fold]');
  if (!t) return;
  const d = t.dataset, g = S.game;
  const wasMenu = S.ui.menu || S.ui.eyemenu;
  const boardMode = S.ui.panel || S.ui.placing || S.ui.choosing;
  let result;
  if (d.a !== undefined) {
    if (!ACTIONS[d.a]) return;
    result = ACTIONS[d.a](t);
  } else if (d.seeas) {
    const sh = S.ui.sheet;
    if (sh.page) S.setup.shows[sh.of] = d.seeas;
    else {
      snapshot();
      const st = g.seats[sh.seat];
      if (disguiseOf(st) === 'drunk') {
        st.role = d.seeas; st.evil = false;
        if (!isDrunkSeat(st)) st.rems.push({ role: 'drunk', label: 'Is The Drunk' });
      } else st.shown = d.seeas;
    }
    close();
  } else if (d.compose) {
    const p = S.draft.picked;
    if (p.has(d.compose)) p.delete(d.compose); else p.add(d.compose);
  } else if (d.pick) {
    const p = S.setup.picked;
    if (p.has(d.pick)) p.delete(d.pick); else p.add(d.pick);
  } else if (d.pickTheme) {
    S.theme = d.pickTheme;
  } else if (d.focus) {
    S.ui.focus = S.ui.focus === d.focus ? null : d.focus;
  } else if (d.act) {
    const same = S.ui.action?.id === d.act;
    S.ui.action = same ? null : { id: d.act };
    S.ui.focus = same ? null : d.act;
    S.ui.placing = null;
  } else if (d.wiki) {
    S.ui.sheet = { ...S.ui.sheet, id: d.wiki, listTop: overlay.querySelector('.sheet-body')?.scrollTop ?? 0, jump: 0 };
    wikiNav(); result = 'none';
  } else if (d.wikied) {
    S.ui.sheet = { ...S.ui.sheet, ed: d.wikied, jump: 0 };
    wikiNav(); result = 'none';
  } else if (d.fold) {
    if (folded().has(d.fold)) folded().delete(d.fold); else folded().add(d.fold);
  } else if (d.wikiopen) {
    result = ACTIONS.wikiopen(t);
  } else if (d.remsize) {
    S.reminderSize = d.remsize;
  } else if (d.unlog !== undefined) {
    for (const k of String(d.unlog).split(',').map(Number).sort((a, b) => b - a)) g.log.splice(k, 1);
  } else if (d.actpick !== undefined) {
    S.ui.sheet = { type: 'showpick', id: S.ui.action.id, tab: S.ui.drawer, n: +d.actpick, picked: [] };
  } else if (d.actshow !== undefined) {
    const id = S.ui.action.id, tab = S.ui.drawer, entry = SHOWS[id][tab][+d.actshow];
    const marked = entry.fromRem ? markedRole(entry, id).role : null;
    if (marked) S.ui.card = { roles: [marked] };
    else if (entry.pick) S.ui.sheet = { type: 'showpick', id, tab, n: +d.actshow, picked: [] };
    else S.ui.card = showEntry(entry, id);
    if (S.ui.card) logShown(id, S.ui.card);
  } else if (d.actwords !== undefined) {
    S.ui.card = { words: d.actwords, big: true };
  } else if (d.actseat) {
    const [n, i] = d.actseat.split(':').map(Number), id = S.ui.action.id;
    S.ui.card = showEntry(SHOWS[id][S.ui.drawer][n], id, [], i);
    logShown(id, S.ui.card);
  } else if (d.actchoose !== undefined) {
    S.ui.placing = null;
    S.ui.choosing = { n: +d.actchoose };
  } else if (d.pickshow) {
    const sh = S.ui.sheet, max = pickSpec(SHOWS[sh.id][sh.tab][sh.n]).count;
    if (sh.picked.includes(d.pickshow)) sh.picked.splice(sh.picked.indexOf(d.pickshow), 1);
    else if (max === 1) sh.picked = [d.pickshow];
    else if (sh.picked.length < max) sh.picked.push(d.pickshow);
  } else if (d.place) {
    const at = d.place.indexOf('|'), role = d.place.slice(0, at), label = d.place.slice(at + 1);
    S.ui.placing = S.ui.placing?.role === role && S.ui.placing.label === label ? null : { role, label };
  } else if (d.unplace) {
    const [i, k] = d.unplace.split(':').map(Number);
    snapshot();
    logOff(g.seats[i].rems[k].role, g.seats[i].rems[k].label, i);
    g.seats[i].rems.splice(k, 1);
  } else if (d.seat !== undefined && S.ui.choosing) {
    const id = S.ui.action.id;
    S.ui.card = showEntry(SHOWS[id][S.ui.drawer][S.ui.choosing.n], id, [], +d.seat);
    logShown(id, S.ui.card);
    S.ui.choosing = null;
  } else if (d.seat !== undefined && S.ui.placing) {
    // Placing: a character with one of this reminder moves it; one with several adds another.
    const { role, label } = S.ui.placing, count = reminderKinds(role).find(([l]) => l === label)?.[1] ?? 1;
    snapshot();
    const placed = placedOf(role, label);
    if (placed.length >= count) { const [i, k] = placed[0]; logOff(role, label, i); g.seats[i].rems.splice(k, 1); }
    g.seats[+d.seat].rems.push({ role, label });
    logPlace(role, label, +d.seat);
    S.ui.placing = null;
  } else if (d.seat !== undefined) {
    const i = +d.seat;
    close();
    S.ui.menu = { seat: i };
    // Tapping a seat through a covering drawer also dismisses the drawer.
    if (!lastFrame.covering) result = 'overlay';
  } else if (d.rem) {
    const [i, k] = d.rem.split(':').map(Number);
    snapshot();
    logOff(g.seats[i].rems[k].role, g.seats[i].rems[k].label, i);
    g.seats[i].rems.splice(k, 1);
  } else if (d.tab) {
    if (lastFrame?.compact) S.ui.panel = false;
    S.ui.choosing = null;
    S.ui.drawer = S.ui.drawer === d.tab ? null : d.tab;
    S.ui.action = null; S.ui.focus = null; S.ui.placing = null;
  } else if (d.setrole !== undefined) {
    snapshot();
    const st = g.seats[S.ui.sheet.seat], was = st.role;
    st.role = d.setrole || null;
    st.evil = isEvil(st.role);
    if (g.phase && was !== st.role) log({ kind: 'role', from: was, to: st.role, ...target(S.ui.sheet.seat) });
    close();
  } else if (d.addrem) {
    const at = d.addrem.indexOf('|');
    snapshot();
    g.seats[S.ui.sheet.seat].rems.push({ role: d.addrem.slice(0, at), label: d.addrem.slice(at + 1) });
    logPlace(d.addrem.slice(0, at), d.addrem.slice(at + 1), S.ui.sheet.seat);
    close();
  } else if (d.bluff) {
    const pick = S.ui.sheet.pick;
    if (pick.includes(d.bluff)) pick.splice(pick.indexOf(d.bluff), 1); else if (pick.length < 3) pick.push(d.bluff);
    result = 'overlay';
  } else if (d.showrole) {
    S.ui = { ...S.ui, card: { roles: [d.showrole], back: backTo() }, sheet: null };
    result = 'overlay';
  } else if (d.words) {
    S.ui = { ...S.ui, card: { words: d.words, back: backTo() }, sheet: null };
    result = 'overlay';
  } else if (d.winner !== undefined) {
    if (!g) return;
    finishGame(d.winner);
    close();
    location.hash = '#/history';
    return;
  }
  if (t.tagName === 'A' || result === 'none') return;
  e.preventDefault();
  if (!boardMode && (result === 'overlay' || (wasMenu && d.a === 'close'))) {
    const ring = app.querySelector('.ring');
    if (ring && (wasMenu || S.ui.menu)) updateHighlights(ring);
    renderOverlay();
    return;
  }
  render();
});

document.addEventListener('input', (e) => {
  if (e.target.matches('[data-cardedit]')) { S.ui.cardText = e.target.value; growCard(e.target); }
  if (e.target.matches('[data-draftname]')) S.draft.name = e.target.value;
  if (e.target.matches('[data-seatname]')) S.game.seats[+e.target.dataset.seatname].name = e.target.value.trim() || `Seat ${+e.target.dataset.seatname + 1}`;
});
document.addEventListener('change', (e) => {
  // One answer per character per phase: a new one replaces the last.
  if (e.target.matches('[data-learned]')) {
    const g = S.game, id = e.target.dataset.learned, text = e.target.value.trim();
    g.log = (g.log ?? []).filter((x) => !(x.kind === 'learned' && x.role === id && x.phase === g.phase));
    if (text) log({ kind: 'learned', role: id, by: ownerOf(id), text });
    return;
  }
  if (e.target.matches('[data-import]') && e.target.files[0]) importScript(e.target.files[0]);
  if (e.target.matches('[data-animate]')) { S.animate = e.target.checked; still = !canMove; render(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('[data-seatname]')) e.target.blur();
  // Escape hides a drawn token, as in the original, before anyone else sees it.
  if (e.key === 'Escape' && (S.ui.placing || S.ui.choosing)) { S.ui.placing = null; S.ui.choosing = null; render(); return; }
  if (e.key === 'Escape' && route().name === 'draw' && S.game?.draw?.turn && S.game.draw.turn.phase !== 'pick') { S.game.draw.turn.phase = 'covered'; render(); return; }
  if (e.key === 'Escape' && !overlay.innerHTML.trim() && app.querySelector('.ref.open')) { ACTIONS.closeaction(); render(); return; }
  if (e.key === 'Escape' && overlay.innerHTML.trim()) { close(); S.ui.about = false; render(); }
  if (e.key === 'Enter' && e.target.matches('[data-name]')) { ACTIONS.savename(); render(); }
  if (e.key === 'Enter' && e.target.matches('[data-learned]')) e.target.blur();
  if (e.key === 'Enter' && e.target.matches('[data-bionote]') && e.target.value.trim()) {
    logText(e.target.value.trim());
    render();
    const field = app.querySelector('[data-bionote]'), body = app.querySelector('.drawer-body');
    if (body) body.scrollTop = body.scrollHeight;
    field?.focus();
  }
  if (e.key === 'Enter' && e.target.matches('[data-note]')) { ACTIONS.savenote(); render(); }
});
addEventListener('hashchange', () => {
  if (route().name !== 'compose' && S.draft?.id) S.draft = null; // leaving an edit discards it
  S.ui = { drawer: S.ui.drawer, wide: S.ui.wide, all: S.ui.all, panel: S.ui.panel && route().name === 'game' }; render(); });
// Keep the live field mounted while the soft keyboard changes the viewport.
let resizeTimer, pendingResize = false;
function resizeView() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const field = document.activeElement;
    const editing = field.matches('input:not([type=checkbox]):not([type=file]), textarea');
    if (editing && renderedWidth === screenWidth()) { pendingResize = true; return; }
    pendingResize = false;
    const attr = editing && field.getAttributeNames().find(name => name.startsWith('data-'));
    const start = field.selectionStart, end = field.selectionEnd;
    render();
    const replacement = attr && document.querySelector('[' + attr + ']');
    if (replacement) {
      replacement.value = field.value;
      replacement.focus();
      if (start != null) replacement.setSelectionRange(start, end);
    }
  }, 120);
}
// The height left above the keyboard, and dvh for the browsers without it. A pinch shrinks the visual
// viewport too, but not the page, so its scale is taken back out: skipping a zoomed view instead left the
// sheets at the keyboard's height after it had gone.
const view = window.visualViewport, hasDvh = !!window.CSS?.supports?.('height', '1dvh');
function fitHeight() {
  const { style } = document.documentElement, height = screenHeight();
  style.setProperty('--visible-height', `${view ? Math.min(height, Math.ceil(view.height * view.scale)) : height}px`);
  if (!hasDvh) style.setProperty('--dvh', `${height / 100}px`);
}
addEventListener('resize', () => { fitHeight(); resizeView(); });
// An iPad can report a turn before its page has the new size, so the page's box is watched as well.
const pageBox = window.ResizeObserver && new ResizeObserver(() => {
  fitHeight();
  if (renderedWidth !== screenWidth() || renderedHeight !== screenHeight()) resizeView();
});
function watchPage() { pageBox?.disconnect(); pageBox?.observe(app); }
watchPage();
const typing = () => !!document.activeElement?.matches('input:not([type=checkbox]):not([type=file]), textarea');
document.addEventListener('focusout', () => {
  if (pendingResize) resizeView();
  // iOS slides the page up for the keyboard and may leave it there, half off the screen.
  setTimeout(() => { if (!typing()) { fitHeight(); scrollTo(0, 0); } }, 120);
});
view?.addEventListener('resize', () => {
  fitHeight();
  if (view.scale === 1 && typing()) document.activeElement.scrollIntoView({ block: 'nearest' }); // zoomed in, the hand decides what is in view
});
// iOS shows a key as pressed (:active) only on a page that listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
// The phase clock on the board.
// Each second: the phase's elapsed time, and a running discussion timer, redrawn when it runs out.
setInterval(() => {
  const g = S.game;
  if (!g) return;
  const el = app.querySelector('.plaque .time');
  const write = (at, text) => { if (at.textContent !== text) at.textContent = text; }; // the same words again would still be laid out again
  if (el) write(el, clock(gameTime(g)));
  if (g.timer?.deadline) {
    if (timerLeft(g.timer) === 0) { g.timer = { ...g.timer, remaining: 0, deadline: null }; render(); return; }
    document.querySelectorAll('.timer-reading').forEach((r) => write(r, timerText(g.timer)));
  }
}, 250);

fitHeight();
render();
setTimeout(warmPictures, 300); // once this page has asked for its own
