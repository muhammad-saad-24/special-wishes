/* Stage 3 (tear the packet + falling tablets) and Stage 4 (five tablets, five memories). */
(function () {
  'use strict';
  var A = window.App, $ = A.$;
  var packet = $('#packet'), top = $('.half.top', packet), bot = $('.half.bot', packet), zone = $('#tearZone'), scissor = $('#scissor'),
      bar = $('#tearBar'), btn = $('#tearBtn'), hint = $('#tearHint'), meter = $('#meter'), row = $('#tabletRow'), oops = $('#oops');
  var progress = 0, torn = false, dragging = false, raf = 0;

  /* jagged "torn paper" edge shared by the two halves */
  var Y = 24;
  function zig(dir) { var pts = [], n = 20; for (var i = 0; i <= n; i++) { var x = dir > 0 ? i * 100 / n : 100 - i * 100 / n; pts.push(x + '% ' + (Y + (i % 2 ? -1.3 : 1.3)) + '%'); } return pts.join(','); }
  top.style.clipPath = 'polygon(0 0,100% 0,' + zig(-1) + ')';
  bot.style.clipPath = 'polygon(' + zig(1) + ',100% 100%,0 100%)';

  function setProg(p) {
    progress = Math.max(progress, Math.min(1, p)); bar.style.width = progress * 100 + '%'; scissor.style.left = progress * 100 + '%';
    top.style.transform = 'rotate(' + (-progress * 14) + 'deg)'; zone.setAttribute('aria-valuenow', Math.round(progress * 100));
    if (progress >= 0.98) finish();
  }
  function fromEvent(e) { var r = zone.getBoundingClientRect(); return (e.clientX - r.left) / r.width; }
  zone.addEventListener('pointerdown', function (e) { if (torn) return; dragging = true; try { zone.setPointerCapture(e.pointerId); } catch (x) {} A.sfx('tear'); setProg(fromEvent(e)); e.preventDefault(); });
  zone.addEventListener('pointermove', function (e) { if (dragging && !torn) setProg(fromEvent(e)); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { zone.addEventListener(ev, function () { dragging = false; }); });
  zone.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setProg(progress + .2); A.sfx('tear'); } });

  btn.addEventListener('click', function () { // fallback: always works
    if (torn || raf) return; A.sfx('click'); A.sfx('tear'); var t0 = performance.now(), from = progress, dur = A.reduce ? 1 : 800;
    (function step(now) { var t = Math.min(1, (now - t0) / dur); setProg(from + (1 - from) * t); if (t < 1 && !torn) raf = requestAnimationFrame(step); else raf = 0; })(t0);
  });

  function finish() {
    if (torn) return; torn = true; dragging = false; setProg(1); packet.classList.add('torn'); top.style.transform = '';
    hint.hidden = true; meter.hidden = true; btn.hidden = true; A.sfx('pop'); A.confetti({ n: 90, ms: 2500, y: .35 }); A.progress.packet = true; A.updateProgress();
    A.later(dropTablets, 500);
  }
  function dropTablets() {
    row.innerHTML = '';
    for (var i = 0; i < 5; i++) (function (i) { var t = document.createElement('div'); t.className = 'tablet'; t.style.setProperty('--r', (A.rand(50) - 25) + 'deg'); t.style.animationDelay = i * .22 + 's'; row.appendChild(t); A.later(function () { A.sfx('tablet'); }, i * 220 + 650); })(i);
    A.later(function () { oops.hidden = false; A.sfx('magic'); }, 5 * 220 + 1000);
    A.later(function () { A.show(4); }, 5 * 220 + 3200);
  }
  A.stages[3] = {
    enter: function () { A.setImg($('img', top), CONFIG.hajmolaPhoto, 'hajmola-packet'); A.setImg($('img', bot), CONFIG.hajmolaPhoto, 'hajmola-packet'); A.preload(CONFIG.memories.map(function (m) { return m.image; })); },
    reset: function () { torn = false; dragging = false; progress = 0; cancelAnimationFrame(raf); raf = 0; packet.classList.remove('torn'); top.style.transform = ''; bar.style.width = '0'; scissor.style.left = '0';
      hint.hidden = false; meter.hidden = false; btn.hidden = false; row.innerHTML = ''; oops.hidden = true; zone.setAttribute('aria-valuenow', 0); }
  };

  /* ---- Stage 4 ---- */
  var wrap = $('#tablets'), foundTxt = $('#foundTxt'), found = {};
  var memModal = A.modal($('#memModal')), secret = A.modal($('#secretModal'));
  function render() {
    wrap.innerHTML = '';
    for (var i = 0; i < 5; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tablet big' + (i === 4 ? ' gold' : '') + (found[i] ? ' done' : '');
      b.style.animationDelay = (-i * .6) + 's'; b.setAttribute('aria-label', i < 4 ? 'Memory ' + (i + 1) + (found[i] ? ' (discovered)' : '') : 'Secret tablet');
      b.textContent = i < 4 ? i + 1 : '?';
      b.addEventListener('click', function () {
        A.sfx('tap'); b.classList.remove('tapped'); void b.offsetWidth; b.classList.add('tapped');
        if (i === 4) { A.later(function () { A.sfx('suspense'); secret.open(); }, 200); return; }
        var m = CONFIG.memories[i]; A.setImg($('#memImg'), m.image, 'memory' + (i + 1)); $('#mcap').textContent = m.caption; $('#memImg').alt = 'Memory ' + (i + 1);
        A.sfx('magic'); A.hearts(8); memModal.open();
        if (!found[i]) { found[i] = true; b.classList.add('done'); count(); }
      });
      wrap.appendChild(b);
    })(i);
    count();
  }
  function count() { var n = Object.keys(found).length; foundTxt.textContent = 'Memories discovered: ' + n + '/4'; A.progress.memories = n; A.updateProgress(); }
  $('#acceptBtn').addEventListener('click', function () { A.sfx('click'); secret.close(); A.show(5); });
  A.stages[4] = { enter: function () { A.preload(CONFIG.challenge.map(function (c) { return c.image; })); render(); }, reset: function () { found = {}; wrap.innerHTML = ''; memModal.close(); secret.close(); } };
})();
