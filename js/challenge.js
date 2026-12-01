/* challenge.js — the AKSOB Challenge: one shared 50-point score across the Games section.

     Where Is This?            10   one scored attempt (Beirut or Byblos, same value)
     AKSOB Knowledge Challenge 10   2 per correct answer
     Student vs. Faculty        5   for making a prediction, right or wrong
     Business Brain            10   the profit puzzle
     Five Hidden Symbols       15   3 per symbol, hidden across the whole issue

   Every game gives one scored attempt; after that it can be replayed for practice.
   Scores live on the reader's device (Store). No campus-wide ranking is shown or
   implied: the only board is the device's own, and only if the reader adds a name. */
window.Challenge = (() => {
  const MAX = { where: 10, know: 10, svf: 5, brain: 10, symbols: 15 };
  const SYMS = [
    { id: 'key', icon: 'key', name: 'The Key', means: 'Opportunity' },
    { id: 'bulb', icon: 'bulb', name: 'The Lightbulb', means: 'Ideas' },
    { id: 'compass', icon: 'compass', name: 'The Compass', means: 'Direction' },
    { id: 'cedar', icon: 'cedar', name: 'The Cedar', means: 'Community' },
    { id: 'star', icon: 'star', name: 'The Star', means: 'Achievement' },
  ];
  const got = k => Store.get('ch.' + k, null);
  const syms = () => Store.get('ch.syms', []);
  const points = () => ({ where: got('where') || 0, know: got('know') || 0, svf: got('svf') || 0, brain: got('brain') || 0, symbols: syms().length * 3 });
  const total = () => Object.values(points()).reduce((a, b) => a + b, 0);
  const done = () => ['where', 'know', 'svf', 'brain'].filter(k => got(k) != null).length + (syms().length === 5 ? 1 : 0);

  /* first attempt is the scored one */
  function award(k, p, el) {
    if (got(k) != null) return false;
    Store.set('ch.' + k, p);
    if (p > 0 && el) { const c = U.center(el); U.floatText(c.x, c.r.top, `+${p}`, '#9A7B2C'); }
    render();
    if (done() === 5) Store.ACH.unlock('challenger');
    return true;
  }

  /* ---- everything that shows the score ------------------------------------------------ */
  function render() {
    const p = points(), t = total(), found = syms();
    U.$$('[data-ch-total]').forEach(n => n.textContent = t);
    U.$$('[data-ch-bar]').forEach(n => n.style.width = (t / 50 * 100) + '%');
    U.$$('[data-ch-done]').forEach(n => n.textContent = done());
    U.$$('[data-ch-sym-count]').forEach(n => n.textContent = found.length);
    U.$$('[data-ch-pts]').forEach(n => {
      const k = n.dataset.chPts, scored = k === 'symbols' ? found.length > 0 : got(k) != null;
      n.textContent = scored ? `${p[k]} / ${MAX[k]}` : `${MAX[k]} pts`;
      n.classList.toggle('is-won', scored && p[k] > 0);
      const row = n.closest('.board__row'); if (row) row.classList.toggle('is-done', k === 'symbols' ? found.length === 5 : got(k) != null);
    });
    U.$$('[data-symrow]').forEach(row => {
      row.innerHTML = SYMS.map(s => `<div class="sym${found.includes(s.id) ? ' is-found' : ''}"><div class="sym__ico">${Icons.svg(s.icon)}</div><b>${s.name}</b>${found.includes(s.id) ? s.means : 'Not found yet'}</div>`).join('');
    });
    U.$$('.hsym').forEach(b => b.classList.toggle('is-found', found.includes(b.dataset.sym)));
  }

  /* ---- the five hidden symbols ------------------------------------------------------------ */
  function initSymbols() {
    U.$$('.hsym').forEach(b => {
      const def = SYMS.find(s => s.id === b.dataset.sym);
      if (!def) return;
      b.innerHTML = Icons.svg(def.icon);
      b.setAttribute('aria-label', 'A hidden symbol');
      b.addEventListener('click', e => {
        e.stopPropagation();
        const list = syms();
        if (list.includes(def.id)) return;
        list.push(def.id); Store.set('ch.syms', list);
        SFX.play('win'); Confetti.fromEl(b, { count: 60, spread: 140, power: 10, colors: ['#C8A951', '#E8D08A', '#fff', '#2E9D6A'] });
        const c = U.center(b); U.floatText(c.x, c.r.top, '+3', '#9A7B2C');
        render();
        if (list.length === 5) {
          Store.ACH.unlock('symbols');
          UI.toast({ kick: 'Hidden symbols', title: "You've found them all!", text: 'Five symbols. One magazine. 15 points added to your score.', icon: 'chest', ms: 5200 });
          setTimeout(() => Confetti.cannons && Confetti.cannons(), 300);
          if (done() === 5) Store.ACH.unlock('challenger');
        } else {
          UI.toast({ kick: `${def.name} · ${def.means}`, title: `${list.length} of 5 symbols discovered`, text: '3 points added. Keep looking: one hides in each part of the issue.', icon: def.icon, ms: 4200 });
        }
      });
    });
  }

  /* ---- Where Is This? ------------------------------------------------------------------------ */
  function initWhere(root) {
    const data = (CONFIG.challenge || {}).where || {};
    const seg = U.$$('.seg button', root), img = U.$('.whereis__img', root), draw = U.$('.draw', img);
    const optsEl = U.$('.pick__opts', root), msg = U.$('.chal__msg', root), wrap = U.$('.whereis', root);
    let campus = 'beirut';
    function load(c) {
      campus = c; const d = data[c]; if (!d) return;
      seg.forEach(b => b.classList.toggle('is-on', b.dataset.c === c));
      wrap.classList.remove('is-done'); optsEl.parentElement.classList.remove('is-locked');
      draw.style.transition = 'none'; draw.style.transformOrigin = d.origin || '50% 50%';
      draw.innerHTML = d.img ? `<img src="${UI.esc(d.img)}" alt="" style="width:100%;height:100%;object-fit:cover">` : Art.svg(d.draw);
      void draw.offsetWidth; draw.style.transition = '';
      optsEl.innerHTML = d.options.map((o, i) => `<button class="pick__opt" type="button" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${UI.esc(o)}</span></button>`).join('');
      msg.innerHTML = got('where') != null ? 'Practice round. Your scored attempt is already in.' : 'Look closely, then choose. Your first answer is the one that counts.';
      U.$$('.pick__opt', optsEl).forEach(b => b.addEventListener('click', () => answer(+b.dataset.i, b)));
    }
    function answer(i, btn) {
      const d = data[campus];
      if (wrap.classList.contains('is-done')) return;
      wrap.classList.add('is-done'); optsEl.parentElement.classList.add('is-locked');
      const ok = i === d.answer;
      U.$$('.pick__opt', optsEl).forEach((b, k) => { if (k === d.answer) b.classList.add('is-right'); });
      if (!ok) btn.classList.add('is-wrong');
      SFX.play(ok ? 'win' : 'fail'); SFX.play('whoosh');
      if (ok) Confetti.fromEl(img, { count: 60, spread: 90, power: 10 });
      const scored = award('where', ok ? MAX.where : 0, btn);
      msg.innerHTML = `<b>${ok ? 'Correct.' : 'Not this time.'}</b> ${UI.esc(d.reveal)} ${scored ? (ok ? '10 points added.' : 'No points this round.') : 'Practice round, no points.'} Try the other campus for fun.`;
    }
    seg.forEach(b => b.addEventListener('click', () => { SFX.play('click'); load(b.dataset.c); }));
    load('beirut');
  }

  /* ---- The AKSOB Knowledge Challenge ------------------------------------------------------------ */
  const KQ = [
    { q: 'On which two campuses does LAU operate?', a: ['Beirut and Tripoli', 'Beirut and Byblos', 'Byblos and Sidon', 'Beirut and Zahle'], c: 1, why: 'LAU has two campuses: Beirut and Byblos.' },
    { q: "Which building houses AKSOB's facilities on the Byblos campus?", a: ['Frem Civic Center', 'Irwin Hall', 'Sage Hall', 'Wadad Sabbagh Khoury Student Center'], c: 0, why: 'In Byblos, AKSOB is at home in the Frem Civic Center.' },
    { q: 'Which LAU alumnus returned to campus in October 2026 to share his leadership journey and discuss a new partnership involving Nestlé?', a: ['The founder of the Michel Issa Foundation', 'The CEO of an unnamed startup', 'Yasser Abdul Malak', 'A visiting government minister'], c: 2, why: 'Yasser Abdul Malak, BS ’97. His story opens this issue.' },
    { q: 'Which organization collaborated with LAU and AKSOB on the Fall 2026 development roadmap for Jbeil District?', a: ['The World Bank', 'The Michel Issa Foundation', 'The International Monetary Fund', 'The European Central Bank'], c: 1, why: 'The Michel Issa Foundation for Local Development. See Beyond Campus.' },
    { q: 'What does MARSAD, launched at AKSOB during Fall 2026, primarily focus on?', a: ['Athletic competitions and student recreation', 'Hospitality management and tourism services', 'Socioeconomic advancement and disparities in the Arab Mashreq', 'International student exchange programs'], c: 2, why: 'Monitoring Arab Regional Socioeconomic Advancement and Disparities.' },
  ];
  const VERDICT = s => s === 5 ? ['AKSOB Expert', 'Okay, you clearly know your School.'] : s >= 3 ? ['Campus Insider', "Pretty impressive. You've definitely been paying attention."] : s >= 1 ? ['Still Exploring', "Looks like there's more to discover. Good thing the magazine's right here."] : ['Time for a Campus Tour', "Well, there's always next semester."];
  function initKnow(root) {
    const body = U.$('.kq', root);
    let idx = 0, score = 0, answered = false;
    function intro() {
      const prev = got('know');
      body.innerHTML = `<div class="kq__end"><p style="font-size:1.8cqw;margin-bottom:1.2cqw;color:var(--ink-2)">Five questions on campus life, Fall 2026 and the people in this issue. Two points each. ${prev != null ? `<br>Your scored attempt: <b style="display:inline;font-size:inherit;color:var(--lau-green)">${prev} / 10</b>. Replays are for practice.` : 'Your first run is the one that counts.'}</p><button class="btn btn--primary btn--sm" type="button" data-hot>${prev != null ? 'Play again for practice' : 'Start the five questions'}</button></div>`;
      body.querySelector('button').addEventListener('click', () => { SFX.play('go'); idx = 0; score = 0; ask(); });
    }
    function ask() {
      answered = false; const q = KQ[idx];
      body.innerHTML = `<div class="quiz__prog">${KQ.map((x, i) => `<i class="${i < idx ? (x.ok ? 'is-on' : 'is-bad') : i === idx ? 'is-cur' : ''}"></i>`).join('')}</div>
        <div class="quiz__q">${idx + 1}. ${UI.esc(q.q)}</div>
        <div class="quiz__opts">${q.a.map((a, i) => `<button class="quiz__opt" type="button" data-o="${i}"><span class="k">${'ABCD'[i]}</span><span>${UI.esc(a)}</span></button>`).join('')}</div>
        <div class="quiz__after"></div>`;
      U.$$('.quiz__opt', body).forEach(b => b.addEventListener('click', () => pick(+b.dataset.o, b)));
    }
    function pick(o, btn) {
      if (answered) return; answered = true;
      const q = KQ[idx]; q.ok = o === q.c;
      U.$$('.quiz__opt', body).forEach(b => { b.disabled = true; if (+b.dataset.o === q.c) b.classList.add('is-right'); });
      if (q.ok) { score++; SFX.play('coin'); } else { btn.classList.add('is-wrong'); SFX.play('fail'); }
      const last = idx + 1 >= KQ.length;
      body.querySelector('.quiz__after').innerHTML = `<div class="quiz__explain">${q.ok ? Icons.svg('check-circle', 'icon--ok') + ' Correct. ' : Icons.svg('x-circle', 'icon--bad') + ' Not quite. '}${UI.esc(q.why)}</div><div class="quiz__next"><button class="btn btn--primary btn--sm" type="button">${last ? 'See my result' : 'Next question'}</button></div>`;
      body.querySelector('.quiz__next button').addEventListener('click', () => { SFX.play('click'); idx++; last ? finish() : ask(); });
    }
    function finish() {
      const [title, line] = VERDICT(score);
      const scored = award('know', score * 2, body);
      body.innerHTML = `<div class="kq__end"><b>${score}/5</b><em>${title}</em><p style="font-size:1.8cqw;color:var(--ink-2);margin:0 0 1.2cqw">${line}<br>${scored ? `${score * 2} points added to your Challenge score.` : 'Practice round, no points added.'}</p><button class="btn btn--ghost btn--sm" type="button">Play again</button></div>`;
      body.querySelector('button').addEventListener('click', () => { SFX.play('click'); intro(); });
      if (score === 5) { Confetti.fromEl(body, { count: 90, spread: 100, power: 12 }); SFX.play('win'); }
    }
    U.on('progress:reset', intro);
    intro();
  }

  /* ---- Student vs. Faculty: predict the winner ------------------------------------------------------ */
  function initSvf(root) {
    const pick = U.$('.pick', root), msg = U.$('.chal__msg', root);
    const lock = () => {
      pick.classList.add('is-locked');
      const i = Store.get('pick.svf', null), o = U.$$('.pick__opt', pick)[i];
      msg.innerHTML = `<b>Prediction locked in${o ? ': ' + UI.esc(o.textContent.trim()) : ''}.</b> The head-to-head is still to be filmed. Its real outcome will be shown here, and never before it exists.`;
    };
    U.on('pick:choose', d => {
      if (d.box !== pick) return;
      award('svf', MAX.svf, pick); SFX.play('coin'); Confetti.fromEl(pick, { count: 40, spread: 90, power: 9 });
      lock();
    });
    if (got('svf') != null) lock();
  }

  /* ---- Business Brain: the profit puzzle -------------------------------------------------------------- */
  function initBrain(root) {
    const opts = U.$$('[data-brain] .pick__opt', root), box = U.$('[data-brain]', root), msg = U.$('.chal__msg', root), sum = U.$('.sum', root);
    const bonus = U.$('[data-bonus]', root);
    function reveal(i, btn, quiet) {
      box.classList.add('is-locked');
      opts.forEach((b, k) => { if (k === 1) b.classList.add('is-right'); });
      const ok = i === 1;
      if (!ok && btn) btn.classList.add('is-wrong');
      sum.classList.add('is-on');
      if (bonus) bonus.hidden = false;
      if (quiet) { msg.innerHTML = 'Your scored attempt is in. The working is below.'; return; }
      SFX.play(ok ? 'win' : 'fail');
      if (ok) Confetti.fromEl(box, { count: 70, spread: 90, power: 11 });
      const scored = award('brain', ok ? MAX.brain : 0, btn);
      Store.set('brain.pick', i);
      msg.innerHTML = `<b>${ok ? 'Correct: $120.' : 'Not quite. The answer is $120.'}</b> ${scored ? (ok ? '10 points added.' : 'No points this time.') : ''} Revenue is not profit until every cost is covered.`;
    }
    opts.forEach((b, i) => b.addEventListener('click', () => { if (!box.classList.contains('is-locked')) reveal(i, b); }));
    if (bonus) U.$$('.chipbtn', bonus).forEach(b => b.addEventListener('click', () => {
      if (bonus.classList.contains('is-done')) return;
      bonus.classList.add('is-done');
      U.$$('.chipbtn', bonus).forEach(x => { if (x.dataset.ok != null) x.classList.add('is-right'); });
      if (b.dataset.ok == null) b.classList.add('is-wrong');
      const m = U.$('[data-bonus-msg]', bonus); if (m) m.hidden = false;
      SFX.play(b.dataset.ok != null ? 'coin' : 'fail');
    }));
    if (got('brain') != null) { const i = Store.get('brain.pick', 1); reveal(i, opts[i], true); }
  }

  function init() {
    initSymbols();
    U.$$('[data-ch-game="where"]').forEach(initWhere);
    U.$$('[data-ch-game="know"]').forEach(initKnow);
    U.$$('[data-ch-game="svf"]').forEach(initSvf);
    U.$$('[data-ch-game="brain"]').forEach(initBrain);
    U.$$('[data-ch-save]').forEach(b => b.addEventListener('click', () => { SFX.play('click'); UI.gameResult({ game: 'challenge', score: total() }); }));
    render();
    U.on('progress:reset', render);
  }
  return { init, render, total, points, SYMS, MAX };
})();
