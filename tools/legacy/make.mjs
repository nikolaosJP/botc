// Builds legacy.html and legacy/ from the app's own source, for browsers older than Safari 14.1 (iOS 10.3 to 14.4).
//   cd tools/legacy && npm install && node make.mjs
// The scripts are compiled to what iOS 10.3 reads, behind shims.js. The stylesheets are rewritten: what those
// browsers don't know is said another way below, after base.css, and extra.css has the last word. Pictures become PNG or JPEG.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';
import postcss from 'postcss';
import selectorParser from 'postcss-selector-parser';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)), OUT = join(ROOT, 'legacy');
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const index = read('index.html');
const styles = [...index.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
const scripts = [...index.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
// tools/check-legacy.mjs compares this with the source, so a forgotten build is noticed.
export const sources = ['index.html', ...styles, ...scripts, 'tools/legacy/make.mjs', 'tools/legacy/shims.js', 'tools/legacy/old-css.js', 'tools/legacy/base.css', 'tools/legacy/extra.css'];
const stamp = createHash('sha256').update(sources.map(read).join('\0')).digest('hex').slice(0, 16);

// ---- Pictures
const opaque = new Set(), linked = new Set();
// Before Safari 12.1 a link inside an SVG is an xlink:href.
const links = /(<(?:use|image|textPath)\b[^>]*?\s)href=/g;
async function pictures(dir = 'assets') {
  const jobs = [];
  for (const name of readdirSync(join(ROOT, dir))) {
    const file = `${dir}/${name}`;
    if (statSync(join(ROOT, file)).isDirectory()) { jobs.push(pictures(file)); continue; }
    if (name.endsWith('.svg') && read(file).search(links) >= 0) {
      linked.add(file);
      mkdirSync(join(OUT, dir), { recursive: true });
      writeFileSync(join(OUT, file), read(file).replace(links, '$1xlink:href=').replace('<svg ', '<svg xmlns:xlink="http://www.w3.org/1999/xlink" '));
    }
    if (!name.endsWith('.webp')) continue;
    jobs.push((async () => {
      const image = sharp(join(ROOT, file)), { hasAlpha, width, height } = await image.metadata();
      if (!hasAlpha) opaque.add(file);
      const out = join(OUT, file.replace(/webp$/, hasAlpha ? 'png' : 'jpg'));
      if (existsSync(out) && statSync(out).mtimeMs > statSync(join(ROOT, file)).mtimeMs) return;
      mkdirSync(dirname(out), { recursive: true });
      // These screens are at most 1536 by 2048, and a character is seldom drawn wider than 200 of their pixels.
      const most = dir === 'assets/characters' ? 200 : hasAlpha ? 512 : 1024;
      if (Math.max(width, height) > most) image.resize(most, most, { fit: 'inside' });
      await (hasAlpha ? image.png({ palette: true, quality: 82, effort: 10 }) : image.jpeg({ quality: 62, mozjpeg: true })).toFile(out);
    })());
  }
  await Promise.all(jobs);
}
await pictures();

// ---- Styles
const css = postcss.root();
for (const file of styles) css.append(postcss.parse(read(file), { from: file }).nodes);
const has = []; // what a :has() asks, answered with a class by Legacy.fit
const split = (text, at = /\s/) => { // on spaces or commas outside brackets
  const parts = ['']; let deep = 0;
  for (const c of text.trim()) { if (c === '(') deep++; if (c === ')') deep--; if (!deep && at.test(c)) parts.push(''); else parts[parts.length - 1] += c; }
  return parts.map((p) => p.trim()).filter(Boolean);
};

// None of these browsers has container units or color-mix(): css/compat.css is for all of them.
css.walkAtRules('container', (rule) => rule.remove());
css.walkAtRules('supports', (rule) => { if (rule.params.startsWith('not')) rule.replaceWith(rule.nodes); else if (/dvh/.test(rule.params)) rule.remove(); });
css.walkDecls((decl) => { if (/cq[whib]|cqmin|color-mix/.test(decl.value) || /^(container|text-wrap|overscroll-behavior|contain$)/.test(decl.prop)) decl.remove(); });

// Selectors: :is() is written out, :has() becomes a class, and what is only for :focus-visible goes.
const expand = (selector) => {
  const m = /:is\(/.exec(selector);
  if (!m) return [selector];
  let end = m.index + 4;
  for (let deep = 1; deep; end++) { if (selector[end] === '(') deep++; if (selector[end] === ')') deep--; }
  return split(selector.slice(m.index + 4, end - 1), /,/).flatMap((one) => {
    const before = selector.slice(0, m.index), after = selector.slice(end);
    return expand(`${before}${one}${after}`);
  });
};
const answer = (selector) => {
  const m = /:has\(/.exec(selector);
  if (!m) return selector;
  let end = m.index + 5;
  for (let deep = 1; deep; end++) { if (selector[end] === '(') deep++; if (selector[end] === ')') deep--; }
  const of = selector.slice(0, m.index), inner = selector.slice(m.index + 5, end - 1);
  let known = has.find((h) => h.of === of && h.inner === inner);
  if (!known) has.push(known = { of, inner, name: `has-${has.length + 1}` });
  return answer(`${of}.${known.name}${selector.slice(end)}`);
};
css.walkRules((rule) => {
  if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
  const kept = rule.selectors.filter((s) => !/:focus-visible|:has\([^)]*:(active|focus)/.test(s)).flatMap(expand).map(answer);
  if (kept.length) rule.selectors = kept; else rule.remove();
});

// What rules an element meets, told from its selector: every part of an earlier rule's selector must be in this one's.
const parsed = new Map();
const compounds = (selector) => {
  if (!parsed.has(selector)) {
    const parts = [{ items: new Set(), pseudo: '' }];
    selectorParser((root) => root.first.each((node) => {
      const last = parts[parts.length - 1];
      if (node.type === 'combinator') parts.push({ items: new Set(), pseudo: '' });
      else if (node.type === 'pseudo' && /^::|^:(before|after)$/.test(node.value)) last.pseudo = node.value.replace(/^:+/, '');
      else last.items.add(String(node).trim());
    })).processSync(selector);
    parsed.set(selector, parts);
  }
  return parsed.get(selector);
};
const within = (a, b) => a.pseudo === b.pseudo && [...a.items].every((item) => b.items.has(item));
const meets = (earlier, selector) => {
  if (earlier === selector) return true;
  const a = compounds(earlier), b = compounds(selector), subject = a[a.length - 1];
  if (!within(subject, b[b.length - 1])) return false;
  if ([...subject.items].some((item) => /^[.#[]/.test(item))) return a.slice(0, -1).every((part) => ![...part.items].some((i) => i.startsWith('.cover-') && !b.slice(0, -1).some((p) => p.items.has(i))));
  return a.slice(0, -1).every((part) => b.slice(0, -1).some((other) => within(part, other)));
};
const rules = []; // { rule, selector, media, props }, in order
const mediaOf = (rule) => { const at = []; for (let p = rule.parent; p.type !== 'root'; p = p.parent) at.push(p.params); return at.join(' and '); };
css.walkRules((rule) => {
  if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
  const props = {};
  rule.each((d) => { if (d.type === 'decl') props[d.prop] = d.value; });
  if (props.gap) [props['row-gap'], props['column-gap'] = props['row-gap']] = split(props.gap);
  if (props['flex-flow']) for (const v of split(props['flex-flow'])) props[/wrap/.test(v) ? 'flex-wrap' : 'flex-direction'] = v;
  for (const selector of rule.selectors) rules.push({ rule, selector, media: mediaOf(rule), props });
});
// The value a property has where rule number `i` applies, as far as the rules up to it tell.
const known = (i, prop, media = rules[i].media) => {
  for (let j = i; j >= 0; j--) {
    const r = rules[j];
    if (r.props[prop] !== undefined && (!r.media || r.media === media) && meets(r.selector, rules[i].selector)) return r.props[prop];
  }
  return undefined;
};

// translate, rotate and scale are one transform. It holds whatever the element's other rules give it.
const MOVES = ['translate', 'rotate', 'scale', 'transform'];
const joined = (get) => {
  const [move, turn, size, own] = MOVES.map((p) => { const v = get(p); return v && v !== 'none' ? v : ''; });
  return [move && `translate(${split(move).join(', ')})`, turn && `rotate(${turn})`, size && `scale(${split(size).join(', ')})`, own].filter(Boolean).join(' ') || 'none';
};
// A gap between flex items is a margin before every item but the first, or around each where they wrap.
const FLEX = ['gap', 'row-gap', 'column-gap', 'flex-direction', 'flex-wrap', 'flex-flow'];
const KEYS = /\.(key|play|another|join)\b/; // the home page's buttons, styled as .home-cover button
const WRAPS = /\.(grid|word-list|card-tokens|act-tokens|act-row|prep|disguise)$/; // without a box of their own
const boxes = new Set(), given = [];
const pending = [];
rules.forEach(({ rule, selector, media, props }, i) => {
  if (MOVES.slice(0, 3).some((p) => props[p] !== undefined) || (props.transform !== undefined && MOVES.slice(0, 3).some((p) => (known(i, p) ?? 'none') !== 'none'))) {
    pending.push([rule, selector, [['transform', joined((p) => known(i, p))]], '']);
  }
  if (!FLEX.some((p) => props[p] !== undefined)) return;
  const display = known(i, 'display') ?? (KEYS.test(selector) ? 'flex' : '');
  const row = known(i, 'row-gap'), column = known(i, 'column-gap');
  if (!/flex/.test(display) || (row === undefined && column === undefined)) return;
  boxes.add(selector);
  const upright = known(i, 'flex-direction') === 'column', turned = given.some((g) => g.upright !== upright && meets(g.selector, selector));
  given.push({ selector, upright });
  if (WRAPS.test(selector) && !upright) {
    const half = (v) => (v === '0' || !v ? '0px' : `calc(${v} / 2)`);
    const centred = known(i, 'justify-content') === 'center';
    pending.push([rule, selector, centred ? [['margin', `calc(${half(row)} * -1) calc(${half(column)} * -1)`]] : [['margin-right', `calc(${column || '0px'} * -1)`], ['margin-bottom', `calc(${row || '0px'} * -1)`]], '']);
    pending.push([rule, selector, centred ? [['margin', `${half(row)} ${half(column)}`]] : [['margin-right', column || '0'], ['margin-bottom', row || '0']], ' > *:not(#_)']);
  } else {
    pending.push([rule, selector, [[upright ? 'margin-top' : 'margin-left', (upright ? row : column) || '0'], ...(turned ? [[upright ? 'margin-left' : 'margin-top', '0']] : [])], ' > * + *:not(#_)']);
  }
});
const after = new Map(); // so that several rules made from one keep their order
for (const [rule, selector, decls, suffix] of pending) {
  const made = postcss.rule({ selector: selector + suffix, nodes: decls.map(([prop, value]) => postcss.decl({ prop, value })) });
  (after.get(rule) ?? rule).after(made);
  after.set(rule, made);
}
css.walkRules((rule) => {
  if (!(rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name))) return;
  const get = (p) => rule.nodes.find((d) => d.prop === p)?.value;
  if (get('translate') || get('rotate') || get('scale')) rule.append(postcss.decl({ prop: 'transform', value: joined(get) }));
});
css.walkDecls((decl) => {
  const { prop, value } = decl, set = (pairs) => { decl.replaceWith(pairs.map(([p, v]) => decl.clone({ prop: p, value: v }))); };
  const sides = (names) => { const v = split(value); set(names.map((name, i) => [name, v[i] ?? v[i - 2] ?? v[0]])); };
  if (/^(translate|rotate|scale)$/.test(prop)) decl.remove();
  else if (/^(row-|column-)?gap$/.test(prop)) decl.prop = `grid-${prop}`; // flex items ignore it; a grid reads it
  else if (prop === 'inset') sides(['top', 'right', 'bottom', 'left']);
  else if (/^(padding|margin)-(inline|block)$/.test(prop)) sides((/inline/.test(prop) ? ['left', 'right'] : ['top', 'bottom']).map((side) => `${prop.split('-')[0]}-${side}`));
  else if (prop === 'inset-inline') sides(['left', 'right']);
  else if (prop === 'isolation' && !decl.parent.some((d) => d.prop === 'z-index')) decl.after(postcss.decl({ prop: 'z-index', value: '0' })); // for WebKits built without it
  else if (prop === 'border-inline') set([['border-left', value], ['border-right', value]]);
  else if (prop === 'place-items' && value === 'center' && !/\.(cards|stage|drawn)$/.test(decl.parent.selector)) { // a button can't be a grid here
    decl.parent.walkDecls('display', (d) => { d.value = d.value.replace('grid', 'flex'); });
    set([['align-items', 'center'], ['justify-content', 'center']]);
  } else if (prop === 'place-items') set([['align-items', value], ['justify-items', value]]);
  else if (prop === 'position' && value === 'sticky') decl.before(decl.clone({ value: '-webkit-sticky' }));
  else if (/^overflow(-y)?$/.test(prop) && value === 'auto') decl.after(decl.clone({ prop: '-webkit-overflow-scrolling', value: 'touch' }));
  else if (prop === 'transition') decl.value = value.replace(/\b(translate|rotate|scale)\b/g, 'transform');
  else if (prop === 'aspect-ratio') {
    const [w, h = '1'] = value.split('/').map((n) => n.trim()), box = decl.parent;
    if (!/clock-hand|flock/.test(box.selector)) box.after(postcss.rule({ selectors: box.selectors.map((s) => `${s}::before`), nodes: [['content', "''"], ['display', 'block'], ['padding-top', `${(100 * h / w).toFixed(3)}%`]].map(([p, v]) => postcss.decl({ prop: p, value: v })) }));
    decl.remove();
  }
});
css.walkDecls((decl) => {
  while (decl.value.includes('clamp(')) {
    const start = decl.value.indexOf('clamp('); let end = start + 6;
    for (let deep = 1; deep; end++) { if (decl.value[end] === '(') deep++; if (decl.value[end] === ')') deep--; }
    const [low, best, high] = split(decl.value.slice(start + 6, end - 1), /,/);
    decl.value = `${decl.value.slice(0, start)}max(${low}, min(${best}, ${high}))${decl.value.slice(end)}`;
  }
  // Before Safari 12.1 a colour in a gradient has one place: `red 0 5%` is `red 0, red 5%`.
  for (let at = 0; (at = decl.value.indexOf('gradient(', at)) >= 0;) {
    const start = at += 9; let end = start;
    for (let deep = 1; deep; end++) { if (decl.value[end] === '(') deep++; if (decl.value[end] === ')') deep--; }
    const stops = split(decl.value.slice(start, end - 1), /,/).map((stop) => {
      const parts = split(stop), places = parts.slice(1).filter((p) => /^(-?[\d.]|calc\()/.test(p));
      return parts.length === 3 && places.length === 2 && !/^(to|at|from|circle|ellipse|-?[\d.])/.test(stop) ? places.map((p) => `${parts[0]} ${p}`).join(', ') : stop;
    }).join(', ');
    decl.value = decl.value.slice(0, start) + stops + decl.value.slice(end - 1);
  }
  // The styles go into the page itself: these browsers look for a picture named beside a var() from there.
  decl.value = decl.value.replace(/url\((["']?)\.\.\/(assets\/[^)"']+?)(\.webp)?\1\)/g, (_, q, file, webp) => (webp ? `url(legacy/${file}.${opaque.has(`${file}.webp`) ? 'jpg' : 'png'})` : `url(${linked.has(file) ? 'legacy/' : ''}${file})`));
  if (/^(max|min|fit)-content$/.test(decl.value)) decl.cloneBefore({ value: `-webkit-${decl.value}` });
});
const touch = (test) => { const found = []; css.walkDecls('touch-action', (d) => { if (test.test(d.value) && !/^html/.test(d.parent.selector)) found.push(...d.parent.selectors); }); return found.join(','); };
const facts = { has, flex: [...boxes].map((s) => s.replace(/:(not\(:disabled\)|first-child|active|hover)/g, '')).join(','), hold: touch(/^(none|pinch-zoom)$/), panY: touch(/^pan-y$/) };
css.walkRules((rule) => { if (!rule.nodes.length) rule.remove(); });
const styled = await transform(`${read('tools/legacy/base.css')}\n${css}\n${read('tools/legacy/extra.css')}`, { loader: 'css', minify: true, target: 'ios12', legalComments: 'none' });

// ---- Scripts: one file, in the page's own order and scope
const source = [read('tools/legacy/shims.js'), `Object.assign(Legacy, ${JSON.stringify(facts)}); if (window.oldButtons) Object.assign(Legacy, JSON.parse(oldButtons(JSON.stringify(Legacy))));`, ...scripts.map(read)].join('\n;\n')
  .replace(/(['"`])assets\/velvet\/(\$\{[^`]*?\})\.webp/g, '$1legacy/assets/velvet/$2.jpg')
  .replace(/assets\/([^\n]*?)\.webp/g, (all, path) => (all.startsWith('assets/velvet/$') ? `legacy/assets/${path}.jpg` : `legacy/assets/${path}.png`))
  .replace(/assets\/[\w/-]+\.svg/g, (file) => (linked.has(file) ? `legacy/${file}` : file))
  .replace(links, '$1xlink:href=')
  .replace(/legacy\/legacy\//g, 'legacy/');
if (source.includes('.webp')) throw Error('A picture is still a WebP: ' + source.slice(source.indexOf('.webp') - 80, source.indexOf('.webp') + 5));
const compiled = await transform(source, { loader: 'js', target: 'es2015', minifyWhitespace: true, minifySyntax: true, legalComments: 'none', charset: 'utf8' });
const old = await transform(read('tools/legacy/old-css.js'), { loader: 'js', minifyWhitespace: true, legalComments: 'none' });
for (const w of [...styled.warnings, ...compiled.warnings]) console.warn(w.text, w.location?.lineText?.slice(0, 120) ?? '');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'app.js'), compiled.code);
const lines = index.split('\n').filter((line) => !/<link rel="stylesheet"|<script src=/.test(line)).join('\n')
  .replace(/<script>[\s\S]*?<\/script>/, () => `<!-- Made by tools/legacy/make.mjs from index.html: change that and build again. Source ${stamp} -->
  <script>
    // A browser that can read the app itself belongs there.
    (function () {
      var able = false;
      try { able = CSS.supports('translate', '0px') && !!new Function('a', 'a ??= {}; return a?.b'); } catch (e) { /* no */ }
      if (able && !/[?&]stay\\b/.test(location.search)) location.replace('index.html' + location.hash);
    })();
  </script>
  <style>${styled.code}</style>
  <script>${old.code.trim()}</script>`)
  .replace('</body>', '  <script src="legacy/app.js"></script>\n</body>');
writeFileSync(join(ROOT, 'legacy.html'), lines);
const size = (dir) => readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(join(dir, e.name)) : statSync(join(dir, e.name)).size), 0);
console.log(`legacy/ built: ${Math.round(compiled.code.length / 1024)} KB of scripts, ${Math.round(styled.code.length / 1024)} KB of styles, ${Math.round(size(join(OUT, 'assets')) / 1024)} KB of pictures`);
