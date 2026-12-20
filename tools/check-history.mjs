// Run with node tools/check-history.mjs. Each context simulates a fresh page load.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const storage = {
  removeItem(key) { delete this[key]; },
  getItem(key) { return this[key] ?? null; },
  setItem(key, value) { this[key] = value; },
};
function session(localStorage = storage, confirm = () => true) {
  const context = createContext({
    window: {}, document: { getElementById: () => ({}), addEventListener() {} }, location: {}, localStorage, confirm,
  });
  for (const [, src] of read('index.html').matchAll(/<script src="([^"]+)"/g)) {
    if (src === 'js/main.js') break;
    runInContext(read(src), context, { filename: src });
  }
  return code => runInContext(code, context);
}
const first = session(), second = session();
assert.match(first('historyView()'), /No games yet/);
first(`
  S.scripts.custom1 = { name: 'My <script>', roles: ['chef'] };
  S.setup = { edition: 'custom1', count: 7, picked: new Set(), shows: {} };
  newGame();
  S.game.seats[0].name = 'Robin';
  S.game.seats[0].role = 'chef';
  logCast(S.game);
  S.game.phase = 1;
  logText('Night note');
  finishGame('Good');
`);
const setup = "S.setup = { edition: 'tb', count: 5, picked: new Set(), shows: {} }; newGame();";
second(setup + "finishGame('Evil');");
const reload = session();
reload(setup + "finishGame('');");
const html = session()('historyView()');
assert.equal(html.match(/class="past-game"/g).length, 3);
for (const text of ['Good won', 'Evil won', 'No winner recorded', 'Robin Chef', 'Night note', 'My &#60;script&#62;']) {
  assert.ok(html.includes(text), text);
}
const broken = session({ ...storage, 'botc.history.v1.broken': '{', setItem() { throw new Error('quota'); } });
const fallback = broken(setup + "finishGame('Evil'); historyView();");
assert.match(fallback, /could not be read/);
assert.match(fallback, /Only available in this tab/);
assert.match(fallback, /Night note/);
assert.equal(fallback.match(/class="past-game"/g).length, 4);
assert.match(session(null)(setup + "finishGame('Good'); historyView();"), /Good won/);
// Pick by the saved key, even when multiple games have the same script and timestamp.
const evil = Object.keys(storage).find(k => k.startsWith('botc.history.') && JSON.parse(storage[k]).winner === 'Evil');
const removeEvil = `ACTIONS.deletehistory({ dataset: { key: '${evil}', game: 'Trouble Brewing' } }); historyView();`;
assert.match(session(storage, () => false)(removeEvil), /Evil won/);
session()(removeEvil);
const after = session()('historyView()');
assert.equal(after.match(/class="past-game"/g).length, 2);
assert.doesNotMatch(after, /Evil won/);
assert.match(after, /No winner recorded/);
assert.match(after, /Night note/);
assert.equal(broken('deleteHistoryGame(S.unsavedGames[0].key)'), true);
assert.doesNotMatch(broken('historyView()'), /Only available in this tab/);
storage.unrelated = 'keep';
assert.equal(session()("deleteHistoryGame('unrelated')"), false);
assert.equal(storage.unrelated, 'keep');
console.log('History persistence, deletion, concurrent sessions and storage failure checks passed');
