(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canAnimate = !reduce && 'IntersectionObserver' in window;
  var observer = canAnimate ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); observer.unobserve(en.target); }
    });
  }, { threshold: 0.12 }) : null;
  var firstRender = true;

  var get = function (obj, path) {
    return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, obj);
  };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  var reveal = function (node) {
    node.classList.add('reveal');
    if (firstRender && observer) observer.observe(node);
    else node.classList.add('in');
    return node;
  };
  var fill = function (id, items, make) {
    var box = document.getElementById(id);
    if (!box) return;
    box.replaceChildren.apply(box, items.map(make));
  };

  function render(lang) {
    var t = CONTENT[lang] || CONTENT.id;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-k]').forEach(function (n) {
      var v = get(t, n.getAttribute('data-k'));
      if (typeof v === 'string') n.textContent = v;
    });

    fill('stats', t.stats, function (s) {
      var d = el('div', 'stat');
      d.append(el('p', 'stat-n', s.n), el('p', 'stat-l', s.l));
      return reveal(d);
    });
    fill('facts', t.facts, function (f) {
      var d = el('div', 'fact');
      d.append(el('dt', null, f.k), el('dd', null, f.v));
      return d;
    });
    fill('services', t.services, function (s, i) {
      var d = el('div', 'service');
      d.append(el('p', 'num', String(i + 1).padStart(2, '0')), el('h3', null, s.title), el('p', null, s.desc));
      return reveal(d);
    });
    var max = Math.max.apply(null, t.industries.map(function (x) { return x.count; }));
    fill('industries', t.industries, function (x) {
      var d = el('div', 'industry');
      var head = el('div', 'industry-head');
      head.append(el('h3', null, x.name), el('span', 'industry-count', String(x.count)));
      var bar = el('div', 'bar');
      var fillBar = el('span', 'bar-fill');
      fillBar.style.width = Math.max(6, Math.round(x.count / max * 100)) + '%';
      bar.setAttribute('aria-hidden', 'true');
      bar.append(fillBar);
      d.append(head, bar, el('p', 'industry-types', x.types));
      return reveal(d);
    });
    fill('taxClients', t.taxClients, function (c) {
      var d = el('div', 'client');
      d.append(el('h3', null, c.sector));
      if (c.note) d.append(el('p', 'client-note', c.note));
      var tags = el('div', 'client-tags');
      c.services.forEach(function (s) { tags.append(el('span', 'pill', s)); });
      d.append(tags);
      return reveal(d);
    });
    fill('proj', t.proj, function (p) {
      var a = el('article', 'card');
      a.append(el('span', 'tag', p.tag), el('h3', null, p.title), el('p', null, p.desc));
      return reveal(a);
    });
    fill('skills', t.skills, function (s) { return el('span', 'chip', s); });
    fill('certs', t.certs, function (c) {
      var d = el('div', 'item');
      d.append(el('p', 'name', c.name), el('p', 'meta', c.org + ' · ' + c.year));
      return d;
    });

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', lang); } catch (err) {}
    firstRender = false;
  }

  if (canAnimate) document.documentElement.classList.add('anim');
  document.querySelectorAll('.reveal').forEach(function (n) {
    if (observer) observer.observe(n); else n.classList.add('in');
  });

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
