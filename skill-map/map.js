/* enaasan skill map engine. Reads window.SKILLMAP (data per branch). Runs in the browser only; nothing is sent anywhere. */
(function () {
  var D = window.SKILLMAP, K = D.K, S = D.S, R = D.R, TOUR = D.TOUR;
  if (D.label) document.querySelector('#branch').textContent = D.label;

  /* ---- state ---- */
  var KEY = D.key;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var byId = function (arr, id) { return arr.filter(function (x) { return x.id === id; })[0]; };
  var known = new Set();
  try { (JSON.parse(localStorage.getItem(KEY)) || []).forEach(function (k) { if (byId(K, k)) known.add(k); }); } catch (e) {}
  var st = { role: null, skill: null, tour: -1, saved: null };
  var els = {};
  function save() { if (st.tour < 0) { try { localStorage.setItem(KEY, JSON.stringify(Array.from(known))); } catch (e) {} } }
  function covered(s) { return s.from.some(function (k) { return known.has(k); }); }
  function started(r) { return r.core.filter(function (id) { return covered(byId(S, id)); }).length; }

  /* ---- build nodes ---- */
  function mk(col, cls, id, html, pressed) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'node ' + cls; b.dataset.id = id; b.innerHTML = html;
    if (pressed) b.setAttribute('aria-pressed', 'false');
    $(col).appendChild(b); els[cls.split(' ')[0] + id] = b; return b;
  }
  K.forEach(function (k) { mk('#cK', 'k', k.id, esc(k.t), true).onclick = function () { if (known.has(k.id)) known.delete(k.id); else known.add(k.id); save(); update(); }; });
  S.forEach(function (s) { mk('#cS', 's', s.id, esc(s.t)).onclick = function () { st.skill = st.skill === s.id ? null : s.id; st.role = null; update(); }; });
  R.forEach(function (r) { mk('#cR', 'r role', r.id, esc(r.t) + '<small></small>').onclick = function () { st.role = st.role === r.id ? null : r.id; st.skill = null; update(); }; });

  /* ---- lines ---- */
  var svg = $('#lines'), stage = $('#stage');
  function edge(a, b, cls) {
    var w = stage.getBoundingClientRect(), A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    if (!A.width || !B.width) return '';
    var x1 = A.right - w.left, y1 = A.top + A.height / 2 - w.top, x2 = B.left - w.left, y2 = B.top + B.height / 2 - w.top, m = (x1 + x2) / 2;
    return '<path class="' + cls + '" d="M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2 + '"/>';
  }
  function draw() {
    var out = '';
    if (st.role) {
      var r = byId(R, st.role);
      [['core', ''], ['help', ' ln-help']].forEach(function (g) {
        r[g[0]].forEach(function (id) {
          var s = byId(S, id), c = covered(s);
          out += edge(els['s' + id], els['r' + r.id], (c ? 'ln-have' : 'ln-gap') + g[1]);
          if (c) s.from.forEach(function (k) { if (known.has(k)) out += edge(els['k' + k], els['s' + id], 'ln-k'); });
        });
      });
    } else if (st.skill) {
      var s2 = byId(S, st.skill), c2 = covered(s2);
      s2.from.forEach(function (k) { out += edge(els['k' + k], els['s' + s2.id], known.has(k) ? 'ln-k' : 'ln-gap'); });
      R.forEach(function (r2) {
        var core = r2.core.indexOf(s2.id) > -1, help = r2.help.indexOf(s2.id) > -1;
        if (core || help) out += edge(els['s' + s2.id], els['r' + r2.id], (c2 ? 'ln-have' : 'ln-gap') + (help ? ' ln-help' : ''));
      });
    } else {
      S.forEach(function (s3) { s3.from.forEach(function (k) { if (known.has(k)) out += edge(els['k' + k], els['s' + s3.id], 'ln-k'); }); });
    }
    svg.innerHTML = out;
  }

  /* ---- panel ---- */
  function chips(list, prefix) { return list.map(function (t) { return esc(t); }).join(', '); }
  function panelHtml() {
    var h = '';
    if (st.tour >= 0) {
      h += '<div class="tour"><p class="cap">' + esc(TOUR[st.tour].cap) + '</p><div class="acts">' +
        (st.tour > 0 ? '<button type="button" data-t="back">Back</button>' : '') +
        (st.tour < TOUR.length - 1 ? '<button type="button" class="go" data-t="next">Next</button>' : '<button type="button" class="go" data-t="end">Try it yourself</button>') +
        '<button type="button" data-t="end">Exit tour</button><span style="align-self:center;font-size:13px;color:var(--mist)">' + (st.tour + 1) + ' / ' + TOUR.length + '</span></div></div>';
    }
    if (st.role) {
      var r = byId(R, st.role), n = started(r), gaps = [], tally = {};
      h += '<h3>' + esc(r.t) + '</h3><p>' + n + ' of ' + r.core.length + ' core skills have a start from what you selected.</p><ul>';
      r.core.forEach(function (id) {
        var s = byId(S, id), c = covered(s);
        if (c) h += '<li><span class="tag have">Started</span> <strong>' + esc(s.t) + '</strong> (from ' + chips(s.from.filter(function (k) { return known.has(k); }).map(function (k) { return byId(K, k).t; })) + ')</li>';
        else { gaps.push(s); h += '<li><span class="tag gap">To build</span> <strong>' + esc(s.t) + '</strong><br><span class="step">First step: ' + esc(s.step) + '</span></li>'; s.from.forEach(function (k) { tally[k] = (tally[k] || 0) + 1; }); }
      });
      h += '</ul>';
      var helpful = r.help.map(function (id) { var s = byId(S, id); return esc(s.t) + (covered(s) ? ' (started)' : ''); });
      h += '<p>Also useful: ' + helpful.join(', ') + '.</p>';
      var best = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 3).map(function (k) { return byId(K, k).t; });
      if (best.length) h += '<p>Subjects worth revising or learning for this job: <strong>' + best.map(esc).join(', ') + '</strong>.</p>';
      if (!gaps.length) h += '<p><strong>Every core skill has a start.</strong> Now build proof: small projects you can show.</p>';
    } else if (st.skill) {
      var s4 = byId(S, st.skill), c4 = covered(s4);
      h += '<h3>' + esc(s4.t) + '</h3><p>' + esc(s4.d) + '</p>';
      h += '<p><span class="tag ' + (c4 ? 'have' : 'gap') + '">' + (c4 ? 'You have a start' : 'To build') + '</span> Built from: ' + s4.from.map(function (k) { return esc(byId(K, k).t) + (known.has(k) ? ' (selected)' : ''); }).join(', ') + '.</p>';
      h += '<p class="step">First step: ' + esc(s4.step) + '</p>';
      var need = R.filter(function (x) { return x.core.indexOf(s4.id) > -1; }).map(function (x) { return x.t; }), help = R.filter(function (x) { return x.help.indexOf(s4.id) > -1; }).map(function (x) { return x.t; });
      if (need.length) h += '<p>Core for: ' + need.map(esc).join(', ') + '.</p>';
      if (help.length) h += '<p>Useful for: ' + help.map(esc).join(', ') + '.</p>';
    } else {
      h += '<h3>' + (known.size ? known.size + ' subject' + (known.size > 1 ? 's' : '') + ' selected' : 'Start here') + '</h3><p>' +
        (known.size ? 'Gold lines show the skills your subjects build. The bar inside each job shows how many of its core skills you have a start on. Pick a job or a skill to see more.' :
          'Select the subjects you have studied in the left column. Then pick a job on the right, or a skill in the middle.') + '</p>';
    }
    return h;
  }

  /* ---- update ---- */
  function update() {
    var relevant = null;
    if (st.role) { var r = byId(R, st.role); relevant = new Set(['r' + r.id]); r.core.concat(r.help).forEach(function (id) { relevant.add('s' + id); byId(S, id).from.forEach(function (k) { if (covered(byId(S, id))) relevant.add('k' + k); }); }); }
    else if (st.skill) { var s = byId(S, st.skill); relevant = new Set(['s' + s.id]); s.from.forEach(function (k) { relevant.add('k' + k); }); R.forEach(function (x) { if (x.core.concat(x.help).indexOf(s.id) > -1) relevant.add('r' + x.id); }); }
    K.forEach(function (k) { var e = els['k' + k.id], on = known.has(k.id); e.classList.toggle('known', on); e.setAttribute('aria-pressed', on); e.classList.toggle('dim', !!relevant && !relevant.has('k' + k.id)); });
    var inRole = st.role ? byId(R, st.role) : null;
    S.forEach(function (s) {
      var e = els['s' + s.id], c = covered(s), tied = inRole && inRole.core.concat(inRole.help).indexOf(s.id) > -1;
      e.classList.toggle('have', c && (!inRole || tied) || (c && !inRole)); e.classList.toggle('gap', !!inRole && tied && !c);
      e.classList.toggle('sel', st.skill === s.id); e.classList.toggle('dim', !!relevant && !relevant.has('s' + s.id)); e.setAttribute('aria-pressed', st.skill === s.id);
    });
    R.forEach(function (r) {
      var e = els['r' + r.id], n = started(r);
      e.style.setProperty('--r', known.size ? n / r.core.length : 0);
      e.querySelector('small').textContent = known.size ? n + ' of ' + r.core.length + ' core skills started' : '';
      e.classList.toggle('sel', st.role === r.id); e.classList.toggle('dim', !!relevant && !relevant.has('r' + r.id)); e.setAttribute('aria-pressed', st.role === r.id);
    });
    $('#panel').innerHTML = panelHtml();
    draw();
  }

  /* ---- guided tour ---- */
  function tourStep(i) { var x = TOUR[i]; st.tour = i; known = new Set(x.known); st.role = x.role || null; st.skill = x.skill || null; update(); }
  function tourEnd() { st.tour = -1; known = st.saved || new Set(); st.saved = null; st.role = st.skill = null; update(); $('#tour').focus(); }
  $('#tour').onclick = function () { st.saved = new Set(known); tourStep(0); $('#panel').scrollIntoView({ block: 'nearest' }); };
  $('#panel').onclick = function (e) {
    var t = e.target.dataset && e.target.dataset.t; if (!t) return;
    if (t === 'next') tourStep(st.tour + 1); else if (t === 'back') tourStep(st.tour - 1); else tourEnd();
  };
  $('#clear').onclick = function () { if (st.tour >= 0) return; known.clear(); save(); st.role = st.skill = null; update(); };
  $('#pres').onclick = function () { var on = document.body.classList.toggle('pres'); this.setAttribute('aria-pressed', on); draw(); };

  var raf; function redraw() { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  if (window.ResizeObserver) new ResizeObserver(redraw).observe(stage); else window.addEventListener('resize', redraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  update();
})();
