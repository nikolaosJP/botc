'use strict';
// What the app expects of a browser and iOS 10.3 to 14.4 don't have. Loaded before the app in legacy/app.js;
// Legacy.has, .flex, .hold and .panY are filled in by make.mjs from the stylesheets.

(function () {
  const define = (on, name, value) => { if (!(name in on)) Object.defineProperty(on, name, { value, writable: true, configurable: true }); };
  define(Object, 'fromEntries', (list) => { const o = {}; for (const [k, v] of list) o[k] = v; return o; });
  define(Array.prototype, 'flat', function () { return [].concat(...this); });
  define(Array.prototype, 'flatMap', function (f, self) { return [].concat(...this.map(f, self)); });
  define(Array.prototype, 'at', function (i) { return this[i < 0 ? this.length + i : i]; });
  define(String.prototype, 'matchAll', function (re) {
    const each = new RegExp(re.source, re.flags), found = [];
    for (let m = each.exec(this); m; m = each.exec(this)) { found.push(m); if (!m[0]) each.lastIndex++; }
    return found;
  });
  define(Element.prototype, 'replaceChildren', function (...nodes) { while (this.lastChild) this.lastChild.remove(); this.append(...nodes); });
  define(Blob.prototype, 'text', function () { return new Response(this).text(); });

  // ---- Styles these browsers lack
  // A moved token's place, which the app gives as an individual transform.
  if (!('translate' in document.documentElement.style)) {
    Object.defineProperty(CSSStyleDeclaration.prototype, 'translate', { configurable: true,
      set(value) { const [, x, y] = /^(calc\(.*\)) (calc\(.*\))$/.exec(value) ?? []; this.transform = x ? `translate(${x}, ${y})` : ''; } });
  }
  window.Legacy = {
    // Prepare a drawing before it goes on the page. A gap between flex items is a margin here, and a margin needs
    // an element: loose words beside an icon get one. What a style asks with :has() is answered with a class.
    fit(root) {
      for (const button of window.oldButtons ? root.querySelectorAll('button') : []) {
        const stand = document.createElement('x-button');
        for (const { name, value } of button.attributes) stand.setAttribute(name, value);
        stand.setAttribute('role', button.getAttribute('role') ?? 'button');
        if (!button.disabled) stand.tabIndex = 0;
        stand.append(...button.childNodes);
        button.replaceWith(stand);
      }
      for (const box of root.querySelectorAll(Legacy.flex)) {
        if (!box.firstElementChild) continue;
        for (const node of [...box.childNodes]) {
          if (node.nodeType !== Node.TEXT_NODE || !node.data.trim()) continue;
          const words = document.createElement('x-t');
          node.replaceWith(words);
          words.append(node);
        }
      }
      for (const { of, inner, name } of Legacy.has) {
        for (const el of root.querySelectorAll(of)) {
          el.setAttribute('data-has', '');
          if (root.querySelector(`[data-has] ${inner}`)) el.classList.add(name);
          el.removeAttribute('data-has');
        }
      }
    },
  };

  // What a button does by itself and its stand-in does not.
  if (window.oldButtons) {
    addEventListener('click', (e) => { if (e.target.closest?.('x-button[disabled]')) { e.stopPropagation(); e.preventDefault(); } }, true);
    addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.localName === 'x-button') { e.preventDefault(); e.target.click(); }
    });
  }

  // ---- Element.animate (Safari 13.1)
  // Each animation becomes a keyframes rule for as long as it runs. The app's elements are placed with
  // transforms here, so an animated transform is added to the element's own.
  if (!Element.prototype.animate) {
    const sheet = document.head.appendChild(document.createElement('style')).sheet;
    let count = 0;
    Element.prototype.getAnimations = function () { return this.running ? [this.running] : []; };
    Element.prototype.animate = function (frames, options) {
      const { duration, easing = 'linear', fill = 'none' } = typeof options === 'number' ? { duration: options } : options;
      const own = getComputedStyle(this).transform, base = own === 'none' ? '' : own, name = `legacy-${++count}`;
      const css = frames.map(({ offset, ...props }, i) => `${100 * (offset ?? i / (frames.length - 1))}% { ${Object.entries(props).map(([key, value]) =>
        `${key}: ${key === 'transform' ? `${base} ${value === 'none' ? '' : value}`.trim() || 'none' : value}`).join('; ')} }`).join(' ');
      sheet.insertRule(`@keyframes ${name} { ${css} }`, sheet.cssRules.length);
      this.running?.cancel();
      this.style.animation = `${name} ${duration}ms ${easing} ${fill}`;
      let end;
      const finished = new Promise((resolve, reject) => { end = { resolve, reject }; });
      finished.catch(() => {}); // a cancelled one is not an error to report
      const stop = (settle) => {
        if (!end) return;
        clearTimeout(timer);
        if (this.style.animation.includes(name)) this.style.animation = '';
        for (let i = sheet.cssRules.length - 1; i >= 0; i--) if (sheet.cssRules[i].name === name) sheet.deleteRule(i);
        if (this.running === running) this.running = null;
        end[settle](); end = null;
      };
      const timer = setTimeout(() => stop('resolve'), duration);
      const running = { finished, cancel: () => stop('reject'), finish: () => stop('resolve') };
      this.running = running;
      return running;
    };
  }

  // ---- Pointer events (iOS 13), made from touches, or from the mouse on an old Mac
  if (!window.PointerEvent) {
    const send = (type, at, from, id, kind) => {
      const e = new MouseEvent(type, { bubbles: true, cancelable: true, view: window, clientX: from.clientX, clientY: from.clientY, button: 0, buttons: type === 'pointermove' || type === 'pointerdown' ? 1 : 0 });
      Object.defineProperties(e, { pointerId: { value: id }, pointerType: { value: kind }, isPrimary: { value: true } });
      return (at.isConnected ?? document.contains(at)) ? at.dispatchEvent(e) : document.dispatchEvent(e);
    };
    // A finger keeps the element it landed on, and so does a pointer the app captures.
    Element.prototype.setPointerCapture = Element.prototype.releasePointerCapture = function () {};
    let lastTouch = -1e4;
    document.addEventListener('touchstart', (start) => {
      lastTouch = performance.now();
      if (start.touches.length !== 1) return; // a second finger is a pinch
      const at = start.target, { identifier, clientX: x0, clientY: y0 } = start.changedTouches[0], id = identifier + 2;
      const hold = !!at.closest(Legacy.hold), panY = !hold && !!at.closest(Legacy.panY);
      let on = true, sideways = null;
      const mine = (e) => [...e.changedTouches].find((t) => t.identifier === identifier);
      const off = () => { on = false; at.removeEventListener('touchmove', move); at.removeEventListener('touchend', up); at.removeEventListener('touchcancel', cancel); };
      const move = (e) => {
        const t = mine(e);
        if (!on || !t) return;
        if (e.touches.length > 1 && !hold) { send('pointercancel', at, t, id, 'touch'); off(); return; }
        const dx = Math.abs(t.clientX - x0), dy = Math.abs(t.clientY - y0);
        if (sideways === null && dx + dy > 3) sideways = dx > dy;
        const kept = send('pointermove', at, t, id, 'touch');
        if (hold || (panY && sideways) || !kept) { if (e.cancelable) e.preventDefault(); } // the app's, not a scroll
        else if (sideways !== null) { send('pointercancel', at, t, id, 'touch'); off(); } // the page scrolls with it from here
      };
      const up = (e) => { const t = mine(e); lastTouch = performance.now(); if (on && t) { off(); send('pointerup', at, t, id, 'touch'); } };
      const cancel = (e) => { const t = mine(e); if (on && t) { off(); send('pointercancel', at, t, id, 'touch'); } };
      // Heard on the element itself: they still reach it when a redraw has taken it off the page.
      at.addEventListener('touchmove', move, { passive: false }); at.addEventListener('touchend', up); at.addEventListener('touchcancel', cancel);
      send('pointerdown', at, start.changedTouches[0], id, 'touch');
    }, { passive: true });
    // A tap is followed by the mouse's own events, which are not a second press.
    for (const [mouse, pointer] of [['mousedown', 'pointerdown'], ['mousemove', 'pointermove'], ['mouseup', 'pointerup']]) {
      document.addEventListener(mouse, (e) => { if (e.button === 0 && performance.now() - lastTouch > 800 && !send(pointer, e.target, e, 1, 'mouse') && mouse === 'mousemove') e.preventDefault(); });
    }
  }
})();
