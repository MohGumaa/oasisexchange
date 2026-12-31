/* Review helper only: a small bar to switch colour or return to the list of designs.
   Delete the preview.js line from a page to remove it. */
(function () {
  var m = location.pathname.match(/^(.*\/)(v\d)-(blue|green)\/(.*)$/);
  if (!m) return;
  var bar = document.createElement('nav');
  bar.setAttribute('aria-label', 'Design preview');
  var phone = innerWidth < 640;
  bar.style.cssText = (phone ? 'width:max-content;margin:0 auto;padding-bottom:5px;' : 'position:fixed;left:16px;bottom:16px;z-index:99;') + 'display:flex;gap:4px;padding:5px;border-radius:14px;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.22);font:600 14px/1 system-ui,sans-serif;direction:ltr';
  var link = function (text, href, on) {
    var a = document.createElement('a');
    a.textContent = text; a.href = href;
    if (on) a.setAttribute('aria-current', 'true');
    a.style.cssText = 'min-height:40px;display:inline-flex;align-items:center;padding:0 13px;border-radius:10px;text-decoration:none;color:' + (on ? '#fff' : '#1f2937') + ';background:' + (on ? '#1f2937' : 'transparent');
    bar.appendChild(a);
  };
  link('All designs', m[1] + 'index.html');
  link('Blue', m[1] + m[2] + '-blue/' + m[4] + location.search, m[3] === 'blue');
  link('Green', m[1] + m[2] + '-green/' + m[4] + location.search, m[3] === 'green');
  if (phone) document.body.style.paddingBottom = '96px';
  document.body.appendChild(bar);
})();
