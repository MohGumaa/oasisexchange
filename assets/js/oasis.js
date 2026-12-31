/*! Oasis Exchange: small page engine. No dependencies.
 *  Each page ships as finished HTML. This file then makes it interactive:
 *  it re-renders the page template when state changes and updates only what differs. */
(function () {
  'use strict';
  class Component {
    constructor(props) { this.props = props || {}; this.state = this.state || {}; }
    setState(next) { Object.assign(this.state, typeof next === 'function' ? next(this.state) : next); if (this._app) this._app.update(); }
    renderVals() { return {}; }
  }
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  const get = (path, scope) => {
    if (path === 'true') return true;
    if (path === 'false') return false;
    return path.split('.').reduce((v, k) => (v == null ? undefined : v[k]), scope);
  };
  const fill = (text, scope) => text.replace(HOLE, (_, p) => { const v = get(p, scope); return v == null ? '' : v; });

  function build(node, scope, app, key, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(node.data.includes('{{') ? fill(node.data, scope) : node.data)); return; }
    if (node.nodeType !== 1) return;
    if (node.nodeName === 'TEMPLATE') {
      const d = node.dataset, kids = node.content.childNodes;
      if ('if' in d) { if (get(d.if, scope)) kids.forEach((c, i) => build(c, scope, app, key + '.' + i, out)); }
      else if ('each' in d) (get(d.each, scope) || []).forEach((item, n) => { const inner = Object.create(scope); inner[d.as] = item; inner.$index = n; kids.forEach((c, i) => build(c, inner, app, key + '.' + n + '.' + i, out)); });
      else if ('part' in d) app.part(d.part, { active: d.active }, key, out);
      return;
    }
    const el = node.cloneNode(false);
    for (const a of Array.from(node.attributes)) {
      const one = a.value.match(ONE);
      if (a.name.startsWith('on')) { el.removeAttribute(a.name); if (one) (el._on = el._on || {})[a.name.slice(2)] = get(one[1], scope); continue; }
      if (!a.value.includes('{{')) continue;
      const v = one ? get(one[1], scope) : fill(a.value, scope);
      if (v == null || (v === false && !a.name.startsWith('aria-'))) el.removeAttribute(a.name);
      else el.setAttribute(a.name, v === true && !a.name.startsWith('aria-') ? '' : v);
    }
    node.childNodes.forEach((c, i) => build(c, scope, app, key + '.' + i, el));
    out.appendChild(el);
  }

  const TEXTY = (el) => el.nodeName === 'TEXTAREA' || (el.nodeName === 'INPUT' && !/checkbox|radio/.test(el.type));
  function listen(el, on) {
    el._on = on || {};
    for (const type of Object.keys(el._on)) {
      const real = type === 'change' && TEXTY(el) ? 'input' : type;
      el._bound = el._bound || {};
      if (!el._bound[real]) { el._bound[real] = true; el.addEventListener(real, (e) => { const fn = el._on[type]; if (fn) fn(e); }); }
    }
  }
  function morph(from, to) {
    if (from.nodeType === 3) { if (from.data !== to.data) from.data = to.data; return; }
    if (from.nodeType !== 1) return;
    for (const a of Array.from(from.attributes)) if (!to.hasAttribute(a.name) && !(a.name === 'open' && from.nodeName === 'DETAILS')) from.removeAttribute(a.name);
    for (const a of Array.from(to.attributes)) if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value);
    listen(from, to._on);
    if (from.nodeName === 'INPUT') {
      if (/checkbox|radio/.test(from.type)) { if (to.hasAttribute('checked') || from._on.change) from.checked = to.hasAttribute('checked'); }
      else if (to.hasAttribute('value') && from.value !== to.getAttribute('value')) {
        const end = from.value.length - (from.selectionEnd || 0), focused = document.activeElement === from;
        from.value = to.getAttribute('value');
        if (focused && from.type !== 'email') { const p = Math.max(0, from.value.length - end); try { from.setSelectionRange(p, p); } catch (_) {} }
      }
    }
    kids(from, to);
  }
  const alive = (n) => { if (n.nodeType === 1) { listen(n, n._on); n.childNodes.forEach(alive); } return n; };
  function kids(from, to) {
    const next = Array.from(to.childNodes);
    next.forEach((n, i) => {
      const old = from.childNodes[i];
      if (!old) from.appendChild(alive(n));
      else if (old.nodeType !== n.nodeType || old.nodeName !== n.nodeName) from.replaceChild(alive(n), old);
      else morph(old, n);
    });
    while (from.childNodes.length > next.length) from.removeChild(from.lastChild);
  }

  /* UAE date and time, for example "Thu, 31 Dec 2026 · 9:05 AM GST" */
  const stamp = (ms, weekday, lang) => {
    const now = new Date(ms || Date.now()), zone = { timeZone: 'Asia/Dubai' }, ar = lang === 'ar' && 'ar-AE-u-nu-latn-ca-gregory';
    const date = now.toLocaleDateString(ar || 'en-GB', { ...zone, ...(weekday && { weekday: 'short' }), day: '2-digit', month: 'short', year: 'numeric' });
    return date + ' · ' + now.toLocaleTimeString(ar || 'en-US', { ...zone, hour: 'numeric', minute: '2-digit' }) + (ar ? '' : ' GST');
  };

  window.Oasis = {
    Component, stamp,
    parts: {},
    define(name, template, Class) { const t = document.createElement('template'); t.innerHTML = template.trim(); this.parts[name] = { t, Class }; },
    start(name, root) {
      const parts = this.parts, live = {};
      const app = {
        part(n, props, key, out) {
          const def = parts[n];
          let c = live[key + n];
          if (!c) { c = live[key + n] = new def.Class(props); c._app = app; c._new = true; }
          const scope = c.renderVals();
          def.t.content.childNodes.forEach((x, i) => build(x, scope, app, key + n + i, out));
        },
        update() { const f = document.createElement('div'); app.part(name, {}, '', f); kids(root, f); }
      };
      app.update();
      Object.values(live).forEach((c) => { if (c.componentDidMount) c.componentDidMount(); });
      return app;
    }
  };
})();
