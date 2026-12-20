/* Central audio manager: background music + sound effects, with floating controls.
   Missing audio files are ignored quietly - the site still works without sound. */
(function () {
  'use strict';
  var cfg = CONFIG.audio || {}, sfxOn = true, musicOn = true, vol = cfg.volume != null ? cfg.volume : 0.6;
  var music = null, started = false, protos = {}, playing = 0;
  try { music = new Audio(cfg.music); music.loop = true; music.preload = 'auto'; music.addEventListener('error', function () { console.warn('[MISSING AUDIO] ' + cfg.music); music = null; }); } catch (e) { music = null; }
  Object.keys(cfg.sfx || {}).forEach(function (k) {
    try { var a = new Audio(cfg.sfx[k]); a.preload = 'auto'; a.addEventListener('error', function () { console.warn('[MISSING AUDIO] ' + cfg.sfx[k]); protos[k] = null; }); protos[k] = a; } catch (e) { protos[k] = null; }
  });
  function applyVol() { if (music) music.volume = Math.min(1, vol * 0.45); }
  function startMusic() { if (music && musicOn && started) { applyVol(); var p = music.play(); if (p && p.catch) p.catch(function () {}); } }
  var last = {};
  var API = window.AudioMgr = {
    sfx: function (name) {
      var p = protos[name]; if (!sfxOn || !p) return;
      var now = Date.now(); if (last[name] && now - last[name] < 80) return; last[name] = now;
      if (playing > 4) return;
      try { var a = p.cloneNode(true); a.volume = Math.min(1, vol * 0.8); playing++; a.addEventListener('ended', function () { playing--; }); a.addEventListener('error', function () { playing--; });
        var r = a.play(); if (r && r.catch) r.catch(function () { playing = Math.max(0, playing - 1); }); } catch (e) {}
    },
    unlock: function () { if (started) return; started = true; startMusic(); }
  };
  document.addEventListener('pointerdown', API.unlock, { once: true });
  document.addEventListener('keydown', API.unlock, { once: true });
  var box = document.createElement('div'); box.className = 'audio-ctl'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Sound controls');
  box.innerHTML = '<button type="button" id="mBtn" aria-pressed="true" aria-label="Music on or off" title="Music">🎵</button>' +
    '<button type="button" id="sBtn" aria-pressed="true" aria-label="Sound effects on or off" title="Sound effects">🔔</button>' +
    '<input id="vol" type="range" min="0" max="100" value="' + Math.round(vol * 100) + '" aria-label="Volume">';
  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(box); applyVol();
    box.querySelector('#mBtn').addEventListener('click', function (e) { musicOn = !musicOn; e.currentTarget.setAttribute('aria-pressed', musicOn); if (!music) return; if (musicOn) { started = true; startMusic(); } else music.pause(); });
    box.querySelector('#sBtn').addEventListener('click', function (e) { sfxOn = !sfxOn; e.currentTarget.setAttribute('aria-pressed', sfxOn); });
    box.querySelector('#vol').addEventListener('input', function (e) { vol = e.target.value / 100; applyVol(); });
  });
})();
