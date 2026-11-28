/* ReBoot – termék-részletek ablak: jobb oldali panel asztalon, alulról felcsúszó lap telefonon.
   Adatok: a termék "specs" tömbje (adatbázisból vagy data.js), "desc" leírása, fotói. Mély link: oldal#termek-azonosito */
(function () {
  'use strict';
  var ALL; try { ALL = PRODUCTS.concat(PARTS); } catch (e) { return; }
  var byId = {}; ALL.forEach(function (p) { byId[p.id] = p; });
  var CAT = {}; CATS.concat(PART_CATS).forEach(function (c) { CAT[c.id] = c.label; });
  var GR = { A: 'Alig látszik rajta használat', B: 'Apró karcok, normál használati nyomok', C: 'Kopott, de hibátlanul működik' };
  var TOPIC = 'Egyéb kérdés';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cur = null, last = null, LB = window.RebootLightbox;
  var ds = document.createElement('div');
  ds.className = 'ds'; ds.hidden = true; ds.setAttribute('role', 'dialog'); ds.setAttribute('aria-modal', 'true'); ds.setAttribute('aria-labelledby', 'dsT');
  ds.innerHTML = '<div class="ds-bg" data-x></div><aside class="ds-panel"><span class="ds-grip" aria-hidden="true"></span><button class="ds-x" type="button" data-x aria-label="Bezárás">&times;</button><div class="ds-body"></div><div class="ds-bar"></div></aside>';
  document.body.appendChild(ds);
  var body = ds.querySelector('.ds-body'), bar = ds.querySelector('.ds-bar');
  var isPc = function (p) { return PRODUCTS.indexOf(p) > -1; };
  var real = function (p) { return document.querySelector('[data-add="' + p.id + '"]'); };

  function render(p, list, k) {
    k = k || 0; var pc = isPc(p), rows = (p.specs || []).slice();
    if (pc && p.year) rows.push(['Évjárat', String(p.year)]);
    rows.push(['Állapot', p.grade + ' · ' + GR[p.grade]], ['Garancia', '6 hónap']);
    var chips = String(p.spec || p.compat || '').split(' · ').filter(Boolean);
    body.innerHTML = '<button class="ds-media" type="button" data-zoom aria-label="Kép nagyítása">' + (list.length ? '<img src="' + esc(list[k]) + '" alt="' + esc(p.name) + '">' : iconSVG(p.icon, 'pic')) + '<span class="ds-zoom">' + (list.length ? 'Nagyítás' : 'Fotó hamarosan') + '</span></button>' +
      (list.length > 1 ? '<div class="ds-thumbs">' + list.map(function (s, n) { return '<button type="button" data-ph="' + n + '"' + (n === k ? ' class="on"' : '') + ' aria-label="' + (n + 1) + '. kép"><img src="' + esc(s) + '" alt=""></button>'; }).join('') + '</div>' : '') +
      '<p class="ds-eyebrow">' + esc(CAT[p.cat] || '') + '</p><h2 id="dsT">' + esc(p.name) + '</h2>' +
      '<div class="ds-chips">' + chips.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' +
      (p.desc ? '<p class="ds-desc">' + esc(p.desc) + '</p>' : '') +
      '<h3>Részletes adatok</h3><dl class="ds-specs">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<ul class="ds-trust">' + (pc ? '<li>Átment a diagnosztikán</li><li>Saját példány, ami a polcon van</li>' : '') + '<li>Garancia: 6 hónap</li></ul>';
    body._list = list;
  }
  function paintBar(p) {
    var b = real(p), dis = !b || b.disabled;
    bar.innerHTML = '<div><div class="ds-price">' + fmtFt(p.price) + '</div><div class="ds-stock">' + (p.stock === 1 ? 'Utolsó darab' : p.stock + ' db raktáron') + '</div></div>' +
      '<div class="ds-btns"><button class="btn small" type="button" data-ask>Kérdezek róla</button><button class="btn primary small" type="button" data-buy' + (dis ? ' disabled' : '') + '>' + esc(b ? b.textContent : 'Kosárba') + '</button></div>';
  }
  function open(id, from, keep) {
    var p = byId[id]; if (!p) return;
    cur = p; last = from || null; render(p, []); paintBar(p); ds.hidden = false;
    requestAnimationFrame(function () { ds.classList.add('open'); });
    document.querySelector('.page').inert = true; document.body.style.overflow = 'hidden';
    ds.querySelector('.ds-x').focus();
    if (!keep) history.replaceState(null, '', '#termek-' + id);
    if (LB) LB.photos(p).then(function (list) { if (cur === p && list && list.length) render(p, list); });
  }
  function close() {
    ds.classList.remove('open'); cur = null;
    setTimeout(function () { if (!cur) ds.hidden = true; }, 350);
    var dr = document.getElementById('drawer');
    if (!dr || !dr.classList.contains('open')) { document.querySelector('.page').inert = false; document.body.style.overflow = ''; }
    history.replaceState(null, '', location.pathname + location.search);
    if (last && last.focus) last.focus();
  }
  ds.addEventListener('click', function (e) {
    if (e.target.closest('[data-x]')) return close();
    var ph = e.target.closest('[data-ph]'); if (ph) return render(cur, body._list, +ph.dataset.ph);
    if (e.target.closest('[data-zoom]')) { if (LB) LB.open(cur.id, [cur.id], e.target.closest('[data-zoom]')); return; }
    if (e.target.closest('[data-buy]')) { var b = real(cur); if (b && !b.disabled) b.click(); setTimeout(function () { paintBar(cur); }, 60); return; }
    if (e.target.closest('[data-ask]')) {
      try { sessionStorage.setItem('reboot-pending-form', JSON.stringify({ topic: TOPIC, text: 'Erről a termékről kérdeznék: ' + cur.name + ' (' + fmtFt(cur.price) + ')\n\nA kérdésem:\n' })); } catch (x) { /* nincs tárhely */ }
      location.href = 'kapcsolat.html#kapcsolat';
    }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('button, a, input, select, textarea, .ds, .lb')) return;
    var host = e.target.closest('.card, .prow'), b = host && host.querySelector('[data-add]');
    if (b) open(b.getAttribute('data-add'), host);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.art, .thumb')) { e.preventDefault(); e.target.click(); return; }
    if (ds.hidden || document.querySelector('.lb:not([hidden])')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'Tab') {
      var f = [].slice.call(ds.querySelectorAll('button:not([disabled])')), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  function fromHash() { var m = /^#termek-(.+)$/.exec(location.hash); if (m && byId[m[1]] && (!cur || cur.id !== m[1])) open(m[1], null, true); }
  window.addEventListener('hashchange', fromHash); fromHash();
})();
