// Renders the News section from window.QU_NEWS (src/news-posts.js). Hidden when there are no posts.
(function () {
  var sec = document.getElementById('news');
  var list = document.getElementById('news-list');
  var posts = (window.QU_NEWS || []).filter(function (p) { return p && p.text && p.url; });
  if (!sec || !list || !posts.length) return;

  posts.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });

  function fmt(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    if (!m) return '';
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  posts.slice(0, 6).forEach(function (p) {
    var a = el('a', 'card news-card');
    a.href = p.url;
    a.target = '_blank';
    a.rel = 'noopener';
    if (p.image) {
      var fig = el('div', 'news-img');
      var img = el('img');
      img.src = p.image; img.alt = ''; img.loading = 'lazy';
      fig.appendChild(img);
      a.appendChild(fig);
    }
    var meta = el('div', 'news-meta');
    meta.appendChild(el('span', 'tag', 'LinkedIn'));
    if (fmt(p.date)) {
      var t = el('time', null, fmt(p.date));
      t.setAttribute('datetime', p.date);
      meta.appendChild(t);
    }
    a.appendChild(meta);
    a.appendChild(el('p', 'news-text', p.text));
    a.appendChild(el('span', 'news-more', 'Read on LinkedIn →'));
    list.appendChild(a);
  });

  var follow = document.getElementById('news-follow');
  if (follow && window.QU_LINKEDIN) { follow.href = window.QU_LINKEDIN; follow.hidden = false; }
  sec.hidden = false;
})();
