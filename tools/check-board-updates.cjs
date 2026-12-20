// Run with Playwright installed. Optional CHROME points at a local Chromium executable.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');

async function checkBoard(browser, width, height) {
  const page = await browser.newPage({ offline: true, viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(__dirname + '/../index.html').href);
  await page.evaluate(() => {
    S.setup = { edition: 'tb', count: 15, picked: new Set(), shows: {} };
    newGame();
    S.game.phase = 1;
    S.game.seats.forEach((st, i) => { st.role = EDITIONS.tb.roles[i]; });
    S.game.seats[0].rems.push({ role: 'chef', label: 'Test' });
  });
  await page.waitForSelector('.ring');
  await page.evaluate(() => {
    const click = selector => document.querySelector(selector).click();
    const find = selector => document.querySelector(selector);
    const check = (ok, name) => { if (!ok) throw Error(name); };
    const original = find('[data-seat="1"]');
    click('[data-seat="0"]');
    check(find('.menu') && find('[data-seat="0"].sel'), 'Seat menu');
    click('[data-a="death"]');
    check(find('[data-seat="0"] .dead'), 'Death');
    click('[data-a="undo"]');
    check(!find('[data-seat="0"] .dead'), 'Undo');
    click('[data-a="redo"]');
    check(find('[data-seat="0"] .dead'), 'Redo');
    check(original.isConnected, 'Unchanged seat should stay mounted');
    click('[data-a="undo"]');
    click('[data-tab="first"]');
    click('[data-a="all"]');
    const seat = find('[data-seat="0"]');
    click('[data-act="chef"]');
    check(seat.classList.contains('sel') && find('.rem.lit'), 'Night highlights');
    click('[data-a="actnext"]');
    check(find('[data-act="chef"].done') && !find('.rem.lit'), 'Next step');
    check(seat.isConnected, 'Night actions should preserve the ring');
    click('[data-tab="chars"]');
    click('[data-focus="chef"]');
    check(find('[data-wikiopen="chef"]'), 'Character reference');
    click('[data-tab="chars"]');
  });
  await page.waitForTimeout(350);
  const box = await page.locator('[data-seat="0"]').boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 80, { steps: 6 });
  const moved = await page.locator('[data-seat="0"]').boundingBox();
  assert(Math.abs(moved.y + moved.height / 2 - y - 80) < 2);
  await page.mouse.up();
  await page.waitForTimeout(300);
  assert(await page.evaluate(() => !!S.game.seats[0].pos && !document.querySelector('.dragging')));
  const rem = await page.locator('[data-rem="0:0"]').boundingBox();
  const dest = await page.locator('[data-seat="3"]').boundingBox();
  await page.mouse.move(rem.x + rem.width / 2, rem.y + rem.height / 2);
  await page.mouse.down();
  await page.mouse.move(dest.x + dest.width / 2, dest.y + dest.height / 2, { steps: 6 });
  await page.mouse.up();
  assert(await page.evaluate(() => !!document.querySelector('[data-rem="3:0"]') && !document.querySelector('.drop, .dragging')));
  await page.evaluate(() => { S.game.hidden = true; render(); });
  assert.equal(await page.locator('[data-seat], [data-rem]').count(), 0);
  await page.evaluate(() => { S.game.hidden = false; render(); });
  assert.equal(await page.locator('[data-seat]').count(), 15);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'board updates passed');
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    await checkBoard(browser, 1440, 900);
    await checkBoard(browser, 390, 844);
  } finally { await browser.close(); }
})();
