'use strict';
// Both readers use the offline snapshot in js/data/wiki.js.
const rulesText = () => RULES_HTML;
const WIKI_EDITIONS = ['tb', 'bmr', 'snv'];
const wikiEditions = (ed) => `<div class="segment wiki-eds">${WIKI_EDITIONS.map((e) => `<button type="button" class="${e === ed ? 'on' : ''}" data-wikied="${e}">${DATA.editions[e].name}</button>`).join('')}</div>`;
const wikiList = (ed) => [...TEAMS, 'traveller'].map((t) => {
  const list = DATA.editions[ed].roles.filter((r) => ROLES[r].team === t);
  return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'wiki', 92)}` : '';
}).join('');
const wikiFoot = (sh) => (sh.id ? `<button type="button" class="btn" data-a="wikiback">${icon('back', 18)}All characters</button>`
  : sh.page ? '' : `<button type="button" class="btn" data-a="boardsettings">${icon('back', 18)}Grimoire settings</button>`) + '<button type="button" class="btn primary" data-a="close">Done</button>';
// Moving inside the open wiki: show the list or the page, build an edition's list the first time
// it's wanted and keep it, and leave the rest of the screen alone.
function wikiNav() {
  const win = overlay.querySelector('.sheet-window[aria-label="Character wiki"]'), body = win?.querySelector('.sheet-body');
  if (!body?.querySelector('.wiki-lists')) { render(); return; }
  const sh = S.ui.sheet, lists = body.querySelector('.wiki-lists'), slot = body.querySelector('.wiki-slot');
  if (sh.id) {
    slot.innerHTML = wikiPage(sh.id);
    steady(slot);
    lists.hidden = true;
  } else {
    slot.innerHTML = '';
    lists.querySelectorAll('[data-wikied]').forEach((b) => b.classList.toggle('on', b.dataset.wikied === sh.ed));
    let list = lists.querySelector(`[data-wiki-list="${sh.ed}"]`);
    if (!list) { list = document.createElement('div'); list.dataset.wikiList = sh.ed; list.innerHTML = wikiList(sh.ed); lists.append(steady(list)); }
    lists.querySelectorAll('[data-wiki-list]').forEach((l) => { l.hidden = l !== list; });
    lists.hidden = false;
  }
  body.scrollTop = sh.jump ?? 0;
  delete sh.jump;
  win.querySelector('.sheet-foot').innerHTML = wikiFoot(sh);
}
// Once the wiki is open, the other editions' lists are built in idle moments, out of sight.
const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 60));
function wikiPrebuild() {
  idle(() => {
    const lists = overlay.querySelector('.wiki-lists');
    const ed = lists && WIKI_EDITIONS.find((e) => !lists.querySelector(`[data-wiki-list="${e}"]`));
    if (!ed) return;
    const list = document.createElement('div');
    list.dataset.wikiList = ed; list.hidden = true; list.innerHTML = wikiList(ed);
    lists.append(steady(list));
    wikiPrebuild();
  });
}
// Character names in their team's colour, as the official wiki shows them, and the team words
// too: blue for good, red for evil. Matching is on exact, capitalised names, longest first.
let nameMatcher = null;
function inkNames(text) {
  if (!nameMatcher) {
    const names = Object.values(ROLES).map((r) => [r.name, r.team]).filter(([n]) => n && n.length > 1);
    const words = [['Townsfolk', 'townsfolk'], ['Outsiders', 'outsider'], ['Outsider', 'outsider'], ['Minions', 'minion'], ['Minion', 'minion'], ['Demons', 'demon'], ['Demon', 'demon']];
    const all = [...names, ...words].sort((a, b) => b[0].length - a[0].length);
    nameMatcher = { re: new RegExp(`\\b(${all.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'g'), team: new Map(all) };
  }
  let out = '', at = 0;
  for (const m of text.matchAll(nameMatcher.re)) {
    out += esc(text.slice(at, m.index)) + `<span class="ink ${nameMatcher.team.get(m[1])}">${esc(m[1])}</span>`;
    at = m.index + m[1].length;
  }
  return out + esc(text.slice(at));
}
function wikiPage(id) {
  const r = ROLES[id], w = WIKI[id];
  const sections = w.sections.map(({ heading, items }) =>
    `<h3 class="rules-head">${esc(heading)}</h3><ul${heading === 'How to Run' ? ' class="steps"' : ''}>${items.map((text) => `<li>${inkNames(text)}</li>`).join('')}</ul>`).join('');
  return `<div class="wiki-page"><div class="wiki-top">${token(id, screenWidth() < 600 ? 80 : 120, { named: true })}<div><h2>${esc(r.name)}</h2>
      <small class="label ${r.team}">${esc(TEAM_LABEL[r.team].replace(/s$/, ''))} · ${esc(DATA.editions[r.edition]?.name ?? '')}</small>
      <p class="wiki-ability">${inkNames(w.ability)}</p></div></div>
    <div class="rules-read"><p class="stage-note">${esc(w.flavour)}</p>${sections}</div></div>`;
}
