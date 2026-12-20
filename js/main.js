/* Core: helpers, screen transitions, stage 1 (landing), stage 2 (Hajmola reveal), stage 6 (finale), replay. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var App = window.App = { stages: {}, $: $, progress: { packet: false, memories: 0, challenge: false, gift: false } };
  var reduce = App.reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  App.sfx = function (n) { if (window.AudioMgr) AudioMgr.sfx(n); };
  App.rand = function (n) { return Math.floor(Math.random() * n); };
  App.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = App.rand(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  App.placeholder = function (label) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'><rect width='800' height='800' fill='#dccdf5'/><text x='400' y='380' font-size='46' text-anchor='middle' fill='#4b3560' font-family='Georgia'>MISSING IMAGE</text><text x='400' y='450' font-size='34' text-anchor='middle' fill='#4b3560' font-family='Georgia'>" + String(label).replace(/[<&]/g, '') + "</text></svg>";
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  };
  App.setImg = function (img, src, label) { img.onerror = function () { img.onerror = null; console.warn('[MISSING ASSET] ' + src); img.src = App.placeholder(label || src); }; img.src = src; };
  App.preload = function (list) { list.forEach(function (s) { var i = new Image(); i.src = s; }); };

  App.floaties = function (list, n) {
    if (reduce) return; var fx = $('.fx');
    for (var i = 0; i < n; i++) { var s = document.createElement('span'); s.textContent = list[i % list.length]; s.style.left = Math.random() * 96 + '%'; s.style.fontSize = 14 + Math.random() * 22 + 'px'; s.style.animationDuration = 9 + Math.random() * 9 + 's'; s.style.animationDelay = -Math.random() * 12 + 's'; fx.appendChild(s); }
  };
  App.hearts = function (n) {
    for (var i = 0; i < n; i++) (function (i) { var s = document.createElement('span'); s.className = 'heartpop'; s.textContent = ['💖', '✨', '💗', '🌸'][i % 4]; s.style.left = 5 + Math.random() * 90 + '%'; s.style.fontSize = 18 + Math.random() * 20 + 'px'; s.style.animationDelay = Math.random() * .6 + 's'; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 4200); })(i);
  };
  App.confetti = function (o) {
    o = o || {}; var c = document.createElement('canvas'); c.id = 'confetti'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var ctx = c.getContext && c.getContext('2d'); if (!ctx) { c.remove(); return; }
    var w = c.width = innerWidth, h = c.height = innerHeight, cols = ['#f9c9dc', '#dccdf5', '#d9b25c', '#f6dc98', '#fff', '#e79bb8', '#8f6fcf'];
    var N = reduce ? 30 : (o.n || 150), ps = [], i; for (i = 0; i < N; i++) ps.push({ x: w * (o.x != null ? o.x : .5) + (Math.random() - .5) * w * .2, y: h * (o.y != null ? o.y : .45), vx: (Math.random() - .5) * 15, vy: -Math.random() * 14 - 3, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length] });
    var end = Date.now() + (o.ms || 3500);
    (function tick() { ctx.clearRect(0, 0, w, h); ps.forEach(function (p) { p.vy += .25; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); ctx.restore(); });
      if (Date.now() < end && ps.some(function (p) { return p.y < h + 20; })) requestAnimationFrame(tick); else c.remove(); })();
  };
  App.modal = function (el, onClose) {
    var last = null, api = {};
    function key(e) { if (e.key === 'Escape') { api.close(); return; } if (e.key !== 'Tab') return; var f = el.querySelectorAll('button,a[href]'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    api.open = function () { last = document.activeElement; el.classList.add('open'); document.addEventListener('keydown', key); var x = $('.x', el); if (x) x.focus(); };
    api.close = function () { if (!el.classList.contains('open')) return; el.classList.remove('open'); document.removeEventListener('keydown', key); if (last && last.focus) last.focus(); if (onClose) onClose(); };
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.addEventListener('click', function (e) { if (e.target === el) api.close(); }); $('.x', el).addEventListener('click', api.close);
    return api;
  };
  App.updateProgress = function () {
    var p = App.progress; $('#pPacket').classList.toggle('done', p.packet); $('#pMem').textContent = '💭 Memories ' + p.memories + '/4'; $('#pMem').classList.toggle('done', p.memories === 4);
    $('#pChal').classList.toggle('done', p.challenge); $('#pGift').classList.toggle('done', p.gift);
  };

  var busy = false, timers = [];
  App.later = function (fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; };
  App.show = function (n) {
    if (busy) return; busy = true;
    var cur = $('.screen.active'), nx = $('#s' + n); if (cur) cur.classList.remove('active');
    setTimeout(function () {
      if (cur) cur.hidden = true; nx.hidden = false; void nx.offsetWidth; nx.classList.add('active'); window.scrollTo(0, 0);
      $('#progress').hidden = n < 3; document.body.classList.toggle('dim', n === 6); App.updateProgress();
      if (App.stages[n] && App.stages[n].enter) App.stages[n].enter(); busy = false;
    }, reduce ? 0 : 460);
  };
  App.replay = function () {
    timers.forEach(clearTimeout); timers = []; App.progress = { packet: false, memories: 0, challenge: false, gift: false };
    Object.keys(App.stages).forEach(function (k) { if (App.stages[k].reset) App.stages[k].reset(); }); busy = false; App.show(1);
  };

  /* ---- Stage 1: landing ---- */
  $('#title').textContent = 'HAPPY BIRTHDAY, ' + CONFIG.herName + '! ❤️';
  (function () { var p = new Image(); p.onload = function () { $('#landBg').style.backgroundImage = 'url("' + CONFIG.landingPhoto + '")'; }; p.onerror = function () { console.warn('[MISSING ASSET] ' + CONFIG.landingPhoto); }; p.src = CONFIG.landingPhoto; })();
  App.floaties(['💗', '✨', '💖', '🌸', '🤍', '⭐'], 20);
  App.preload([CONFIG.hajmolaPhoto]); App.sfx('sparkle');
  $('#revealBtn').addEventListener('click', function () { App.sfx('click'); App.sfx('sparkle'); App.show(2); });

  /* ---- Stage 2: Hajmola reveal ---- */
  App.stages[2] = { enter: function () {
    App.setImg($('#bigPack'), CONFIG.hajmolaPhoto, 'hajmola-packet'); App.sfx('pop'); App.later(function () { App.sfx('celebrate'); }, 500);
    App.confetti({ n: 110, ms: 3000, y: .4 }); App.hearts(8);
  } };
  $('#openGiftBtn').addEventListener('click', function () { App.sfx('click'); App.show(3); });

  /* ---- Stage 6: finale ---- */
  var box = $('#giftBox'), rev = $('#reveal');
  App.stages[6] = {
    enter: function () {
      App.sfx('suspense');
      App.later(function () { App.sfx('giftopen'); box.classList.add('open'); }, 2300);
      App.later(function () {
        App.progress.gift = true; App.updateProgress(); App.setImg($('#giftImg'), CONFIG.finalGiftPhoto, 'final-gift'); // the gift photo is only loaded now
        $('#finalMsg').textContent = CONFIG.finalMessage; box.classList.add('gone'); rev.hidden = false; App.sfx('victory'); App.confetti({ n: 220, ms: 5000, y: .35 }); App.hearts(14);
      }, 3500);
    },
    reset: function () { box.classList.remove('open', 'gone'); rev.hidden = true; $('#giftImg').removeAttribute('src'); $('#finalMsg').textContent = ''; }
  };
  $('#replayBtn').addEventListener('click', function () { App.sfx('click'); App.replay(); });
})();
