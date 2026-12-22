// Put into legacy.html after its styles, for iOS 10.3 to 11.2: they have no env(), which is nothing on a screen
// without a notch, nor min() and max(), which are worked out here for the screen's size.
(function () {
  var style = document.querySelector('style'), css = style.textContent, turn;
  var can = function (value) { return CSS.supports('width', value); };
  if (can('env(safe-area-inset-top)') && can('min(1px, 2px)')) return;
  css = css.replace(/env\([^()]*\)/g, '0px');
  // Before Safari 11 a button can't be a flex box either: shims.js puts an x-button in its place.
  if (!can('min(1px, 2px)')) {
    window.oldButtons = function (text) { return text.replace(/(^|[\s>+~,({}])button(?![\w-])/g, '$1x-button').replace(/:disabled/g, '[disabled]'); };
    css = 'x-button{display:inline-block;box-sizing:border-box;text-align:center;letter-spacing:normal;text-transform:none;text-shadow:none;'
      + 'cursor:pointer;-webkit-user-select:none}' + oldButtons(css);
  }
  var scale = function () { return document.documentElement.style.getPropertyValue('--ui').trim() || '1'; }, drawn;
  // A length in pixels, or nothing when it hangs on a value only the element knows.
  var pixels = function (text) {
    var units = { px: 1, vw: innerWidth / 100, vh: innerHeight / 100, '%': innerWidth / 100 };
    var sum = text.replace(/var\(--dvh\)/g, innerHeight / 100 + 'px').replace(/var\(--usable-width\)/g, innerWidth + 'px').replace(/var\(--ui\)/g, scale()).replace(/calc/g, '')
      .replace(/(\d*\.?\d+)(px|vw|vh|%)/g, function (_, n, unit) { return n * units[unit]; });
    return /^[\d.\s()+*/-]+$/.test(sum) ? Function('return ' + sum)() : NaN;
  };
  var one = /\b(min|max)\(((?:[^()]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))*)\)/;
  var pick = function (_, kind, body) {
    var parts = [''], deep = 0, best = 0, i;
    for (i = 0; i < body.length; i++) {
      if (body[i] === '(') deep++;
      if (body[i] === ')') deep--;
      if (body[i] === ',' && !deep) parts.push(''); else parts[parts.length - 1] += body[i];
    }
    parts = parts.map(function (p) { while (one.test(p)) p = p.replace(one, pick); return p.trim(); });
    for (i = 1; i < parts.length; i++) {
      var a = pixels(parts[best]), b = pixels(parts[i]);
      if (isNaN(a) ? false : isNaN(b) || (kind === 'min' ? b < a : b > a)) best = i;
    }
    return /[\s]/.test(parts[best]) && !/^calc\(.*\)$/.test(parts[best]) ? 'calc(' + parts[best] + ')' : parts[best];
  };
  var fit = function () {
    drawn = scale();
    style.textContent = can('min(1px, 2px)') ? css : css.replace(/[^;{}]*\b(?:min|max)\([^;{}]*/g, function (rule) {
      if (/^[^:]*(width|height|ratio)/.test(rule) && /^\s*@|^\s*\(/.test(rule)) return rule; // a media query's own words
      while (one.test(rule)) rule = rule.replace(one, pick);
      return rule;
    });
  };
  fit();
  if (can('min(1px, 2px)')) return;
  addEventListener('resize', function () { clearTimeout(turn); turn = setTimeout(fit, 60); });
  new MutationObserver(function () { if (scale() !== drawn) fit(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
})();
