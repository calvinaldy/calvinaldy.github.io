(function () {
  var get = function (obj, path) {
    return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, obj);
  };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  var fill = function (id, items, make) {
    var box = document.getElementById(id);
    box.replaceChildren.apply(box, items.map(make));
  };

  function render(lang) {
    var t = CONTENT[lang] || CONTENT.id;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-k]').forEach(function (n) {
      var v = get(t, n.getAttribute('data-k'));
      if (typeof v === 'string') n.textContent = v;
    });

    fill('facts', t.facts, function (f) {
      var d = el('div', 'fact');
      d.append(el('dt', null, f.k), el('dd', null, f.v));
      return d;
    });
    fill('exp', t.exp, function (e) {
      var row = el('div', 'exp');
      var body = el('div', 'body');
      body.append(el('h3', null, e.role), el('p', 'org', e.org), el('p', 'desc', e.desc));
      row.append(el('p', 'date', e.date), body);
      return row;
    });
    fill('proj', t.proj, function (p) {
      var a = el('article', 'card');
      a.append(el('span', 'tag', p.tag), el('h3', null, p.title), el('p', null, p.desc));
      return a;
    });
    fill('skills', t.skills, function (s) { return el('span', 'chip', s); });
    fill('certs', t.certs, function (c) {
      var d = el('div', 'item');
      d.append(el('p', 'name', c.name), el('p', 'meta', c.org + ' · ' + c.year));
      return d;
    });
    fill('edu', t.edu, function (e) {
      var d = el('div', 'item');
      d.append(el('p', 'name', e.deg), el('p', 'meta', e.school + ' · ' + e.year));
      return d;
    });

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (err) {}
  }

  var start = 'id';
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (err) {}
  if (q === 'en' || q === 'id') start = q;
  else if (saved === 'en' || saved === 'id') start = saved;

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { render(b.getAttribute('data-lang')); });
  });
  render(start);
})();
