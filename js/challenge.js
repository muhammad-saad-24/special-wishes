/* Stage 5: "Who is this?" - every photo in config.js, asked one by one in the fixed order you wrote. */
(function () {
  'use strict';
  var A = window.App, $ = A.$, LETTERS = ['A', 'B', 'C', 'D'];
  var praise = ['OHHH! Someone has a sharp memory! 😂❤️', 'Boom! Detective mode ON! 🕵️✨', 'Correct! You really know these faces! 😍', 'Yesss! Is there anything you do not remember? 😂'];
  var round = [], idx = 0, score = 0, locked = false;
  var quiz = $('#quiz'), done = $('#done'), opts = $('#opts'), msg = $('#qMsg'), img = $('#qImg');

  function buildRound() {
    var list = CONFIG.challenge, names = [];
    list.forEach(function (c) { if (names.indexOf(c.name) < 0) names.push(c.name); });
    round = list.map(function (c) {                                  // same order as config.js
      var o = (c.options && c.options.length >= 2 && c.options.indexOf(c.name) > -1) ? c.options.slice(0, 4)
        : A.shuffle(names.filter(function (x) { return x !== c.name; })).slice(0, 3).concat(c.name);
      return { photo: c, options: CONFIG.shuffleOptions === false && c.options ? o : A.shuffle(o), answer: c.name };
    });
    idx = 0; score = 0; $('#allN').textContent = round.length;
  }
  function show() {
    var q = round[idx]; locked = false; msg.innerHTML = '&nbsp;'; $('#qNum').textContent = (idx + 1) + '/' + round.length; $('#qBar').style.width = (idx / round.length * 100) + '%';
    A.setImg(img, q.photo.image, q.photo.image); opts.innerHTML = '';
    q.options.forEach(function (name, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = LETTERS[i] + '. ' + name; b.dataset.name = name;
      b.addEventListener('click', function () { answer(b, q); }); opts.appendChild(b);
    });
    var next = round[idx + 1]; if (next) A.preload([next.photo.image]);
  }
  function answer(b, q) {
    if (locked || b.disabled) return;
    if (b.dataset.name === q.answer) {
      locked = true; b.classList.add('right'); score++; A.sfx('correct'); msg.textContent = praise[A.rand(praise.length)]; A.confetti({ n: 40, ms: 1600, y: .6 }); A.hearts(4);
      [].forEach.call(opts.children, function (o) { o.disabled = true; }); $('#qBar').style.width = ((idx + 1) / round.length * 100) + '%';
      A.later(function () { idx++; if (idx >= round.length) finish(); else show(); }, 1500);
    } else { b.classList.add('wrong'); b.disabled = true; A.sfx('wrong'); msg.textContent = 'Oops! Not quite! 😂 Try again!'; }
  }
  function finish() {
    quiz.hidden = true; done.hidden = false; $('#scoreTxt').textContent = score + ' / ' + round.length; A.progress.challenge = true; A.updateProgress();
    A.sfx('victory'); A.confetti({ n: 220, ms: 5000, y: .4 }); A.hearts(16);
  }
  $('#unlockBtn').addEventListener('click', function () { A.sfx('click'); A.show(6); });
  A.quiz = { state: function () { return { round: round, idx: idx, score: score }; } };
  A.stages[5] = {
    enter: function () { buildRound(); quiz.hidden = false; done.hidden = true; show(); },
    reset: function () { round = []; idx = 0; score = 0; quiz.hidden = false; done.hidden = true; opts.innerHTML = ''; }
  };
})();
