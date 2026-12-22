'use strict';

// One key per game keeps independent tabs from overwriting each other's Chronicles.
const HISTORY_PREFIX = 'botc.history.v1.';

function finishGame(winner) {
  const g = S.game;
  logCast(g); // Also capture seats when ending straight from setup.
  logText(winner ? `${winner} won` : 'The game ended with no winner', 'end');
  const record = {
    edition: g.edition, name: script(g.edition).name, players: g.seats.length,
    winner, endedAt: Date.now(), log: g.log, phase: g.phase,
  };
  const key = HISTORY_PREFIX + record.endedAt + '.' + Math.random().toString(36).slice(2);
  try {
    localStorage.setItem(key, JSON.stringify(record));
  } catch {
    S.unsavedGames.unshift({ ...record, key });
  }
  S.game = null;
}

function deleteHistoryGame(key) {
  if (!key?.startsWith(HISTORY_PREFIX)) return false;
  const index = S.unsavedGames.findIndex(g => g.key === key);
  if (index !== -1) S.unsavedGames.splice(index, 1);
  else localStorage.removeItem(key);
  return true;
}

function historyRow(g) {
  const when = new Date(g.endedAt).toLocaleString();
  const chronicle = chronicleList(g.log, g.phase, true, false);
  return `<details class="past-game" data-k="${esc(g.key)}"><summary class="row static"><img src="${logo(g.edition)}" alt=""><span><b>${esc(g.name)}</b>
    <span>${g.players} players · ${g.winner ? `${g.winner} won` : 'No winner recorded'}</span><small>${esc(when)}</small>
    ${S.unsavedGames.includes(g) ? '<small>Only available in this tab</small>' : ''}</span>
    <small class="open-bio">Chronicle ${icon('chevronDown', 16)}</small></summary>
    <div class="past-bio">${chronicle}
      <button type="button" class="btn small danger-line" data-a="deletehistory" data-key="${esc(g.key)}"
        data-game="${esc(g.name)} (${esc(when)})">${icon('trash', 16)}Delete game</button>
    </div></details>`;
}

function historyView() {
  const games = [...S.unsavedGames];
  let warning = '';
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(HISTORY_PREFIX)) continue;
      try {
        const g = JSON.parse(localStorage.getItem(key));
        if (!Number.isFinite(g?.endedAt) || !Number.isInteger(g.players) || !Number.isInteger(g.phase)
          || !['Good', 'Evil', ''].includes(g.winner) || !Array.isArray(g.log)) throw new Error('Invalid game');
        games.push({ ...g, key });
      } catch {
        warning = 'Some saved games could not be read.';
      }
    }
  } catch {
    warning = 'This browser is blocking access to saved games.';
  }
  const rows = games.sort((a, b) => b.endedAt - a.endedAt).map(g => {
    try {
      return historyRow(g);
    } catch {
      warning = 'Some saved games could not be read.';
      return '';
    }
  }).join('');
  if (S.unsavedGames.length) warning += ' Games marked “Only available in this tab” could not be saved. They will disappear if you reload or close this tab.';
  const notice = warning ? `<p class="prose" role="alert">${esc(warning.trim())}</p>` : '';
  const empty = `<div class="empty-state">${icon('archive', 40)}<b>No games yet</b><span>End a game to save its result and Chronicle in this browser.</span>
    <a class="btn primary" href="#/new">${icon('play', 18)}New game</a></div>`;
  return page('History', notice + (rows || (warning ? '' : empty)));
}
