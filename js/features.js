/* features.js — the widgets added for the Fall 2026 issue.

   Nothing here invents a result. There is no server behind the magazine yet, so a
   reader's choice is kept on their own device and no tallies or percentages are
   shown (CONFIG.voting.live). When a real voting service is connected, this is the
   one file to wire it into.

   .pick                 choose an option, the matching panel appears
   .pick[data-ballot]    the same, but the choice only counts after pressing "Vote"
   .guessgroup           slide to guess a figure, then reveal the real one
   [data-zoom]           open a photograph or infographic full size
   .trust__row           answer yes / no, then see what happened at the real event
   .net                  click a market to see how a shock would travel
   [data-radar]          the Opportunity Radar, rendered from CONFIG.radar
   .xscene / .gift       the Christmas scene and the gift box
   .bag, .checklist, .form, [data-copy]                                             */
window.Features = (() => {
  const own = (sel, box) => U.$$(sel, box).filter(n => n.closest('.pick') === box);

  /* ---- pick / ballot ------------------------------------------------------------ */
  function initPick(box) {
    const opts = own('.pick__opt, .doorbtn', box);
    const panels = own('.pick__panel', box).filter(p => !p.classList.contains('pick__panel--idle'));
    const idle = own('.pick__panel--idle', box)[0];
    const key = box.dataset.pick ? 'pick.' + box.dataset.pick : null;
    const ballot = box.dataset.ballot ? 'vote.' + box.dataset.ballot : null;
    const best = box.dataset.best != null && box.dataset.best !== '' ? +box.dataset.best : null;
    const btn = own('.ballot__btn', box)[0], sel = own('.ballot__sel', box)[0];
    const label = o => o.dataset.label || (o.querySelector('span:not(.k)') || o).textContent.trim();
    let cur = -1;

    function show(i, quiet) {
      cur = i;
      opts.forEach((o, k) => { o.classList.toggle('is-on', k === i); o.setAttribute('aria-pressed', k === i); });
      panels.forEach((p, k) => p.classList.toggle('is-on', k === i));
      if (idle) idle.classList.toggle('is-on', i < 0);
      if (best != null && i >= 0 && opts[best]) opts[best].classList.add('is-best');
      if (sel && i >= 0) sel.innerHTML = `Selected: <b>${UI.esc(label(opts[i]))}</b>`;
      if (btn) btn.disabled = i < 0;
      if (!quiet && i >= 0) U.emit('pick:choose', { box, index: i });
    }
    function voted(i) {
      box.classList.add('is-voted');
      own('[data-choice]', box).forEach(n => n.textContent = label(opts[i]));
    }

    opts.forEach((o, i) => o.addEventListener('click', () => {
      if (box.classList.contains('is-voted') || box.classList.contains('is-locked')) return;
      show(i);
      SFX.play(o.classList.contains('doorbtn') ? 'flip' : 'pop');
      if (key) Store.set(key, i);
      if (Store.counters.inc('curious') >= 5) Store.ACH.unlock('curious');
    }));
    if (btn) btn.addEventListener('click', () => {
      if (cur < 0) return;
      Store.set(ballot, cur); voted(cur);
      SFX.play('coin'); Confetti.fromEl(btn, { count: 46, power: 9, spread: 80 });
      Store.ACH.unlock('voter');
    });

    const v = ballot ? Store.get(ballot, null) : null;
    const prev = v != null ? v : (key ? Store.get(key, null) : null);
    show(prev != null && opts[prev] ? prev : -1, true);
    if (v != null && opts[v]) voted(v);
  }

  /* ---- guess, then reveal ----------------------------------------------------------- */
  function initGuessGroup(group) {
    const rows = U.$$('.guess', group).filter(r => r.querySelector('input[type=range]')), chipq = U.$('[data-chipq]', group), go = U.$('[data-guess-reveal]', group);
    rows.forEach(row => {
      const input = row.querySelector('input'), val = row.querySelector('.guess__val span');
      const suf = row.dataset.suffix || '';
      const paint = () => {
        const p = (input.value - input.min) / (input.max - input.min) * 100;
        input.style.setProperty('--v', p + '%'); val.textContent = input.value + suf;
      };
      input.addEventListener('input', () => { paint(); SFX.play('tick'); });
      paint();
    });
    if (chipq) U.$$('.chipbtn', chipq).forEach(b => b.addEventListener('click', () => {
      if (group.classList.contains('is-done')) return;
      U.$$('.chipbtn', chipq).forEach(x => x.classList.toggle('is-on', x === b)); SFX.play('click');
    }));
    if (go) go.addEventListener('click', () => {
      if (group.classList.contains('is-done')) return;
      group.classList.add('is-done');
      rows.forEach((row, i) => setTimeout(() => {
        const input = row.querySelector('input'), suf = row.dataset.suffix || '', ans = +row.dataset.answer;
        const off = Math.abs(input.value - ans);
        row.classList.add('is-done');
        const pin = row.querySelector('.guess__pin');
        pin.style.setProperty('--a', ((ans - input.min) / (input.max - input.min) * 100) + '%'); pin.dataset.l = ans + suf;
        row.querySelector('.guess__val span').textContent = ans + suf;
        row.querySelector('.guess__val small').textContent = off === 0 ? 'spot on' : `you said ${input.value}${suf}`;
        SFX.play('pop');
      }, i * 420));
      if (chipq) setTimeout(() => {
        const right = +chipq.dataset.chipq;
        U.$$('.chipbtn', chipq).forEach((b, i) => { if (i === right) b.classList.add('is-right'); else if (b.classList.contains('is-on')) b.classList.add('is-wrong'); });
        const m = U.$('[data-chipq-msg]', group); if (m) m.hidden = false;
        SFX.play('coin');
      }, rows.length * 420);
      go.disabled = true; go.textContent = 'Findings revealed';
    });
  }

  /* ---- yes / no rows that reveal what really happened -------------------------------- */
  function initTrust(row) {
    const chips = U.$$('.chipbtn', row), mine = row.querySelector('[data-mine]');
    chips.forEach(b => b.addEventListener('click', () => {
      if (row.classList.contains('is-done')) return;
      b.classList.add('is-on'); row.classList.add('is-done');
      if (mine) mine.textContent = b.textContent.trim().toLowerCase();
      SFX.play('pop');
    }));
  }

  /* ---- how a shock travels: an illustrative network of markets ------------------------ */
  function initNet(box) {
    const N = [['A', 60, 46], ['B', 150, 26], ['C', 250, 44], ['D', 340, 30], ['E', 104, 112], ['F', 204, 104], ['G', 304, 112]];
    const L = [[0, 1], [0, 4], [1, 2], [1, 5], [2, 3], [2, 5], [2, 6], [3, 6], [4, 5], [5, 6]];
    const svg = `<svg viewBox="0 0 400 140" role="img" aria-label="Seven hypothetical markets joined by lines">
      ${L.map(([a, b], i) => `<line class="net__link" data-l="${i}" x1="${N[a][1]}" y1="${N[a][2]}" x2="${N[b][1]}" y2="${N[b][2]}"/>`).join('')}
      ${N.map((n, i) => `<g class="net__node" data-n="${i}" tabindex="0" role="button" aria-label="Market ${n[0]}"><circle cx="${n[1]}" cy="${n[2]}" r="15"/><text x="${n[1]}" y="${n[2] + 3.2}">${n[0]}</text></g>`).join('')}
    </svg>`;
    const cap = U.el('div', { class: 'net__cap', html: 'Tap any market to send a shock through the network.' });
    box.innerHTML = svg; box.append(cap);
    U.noFlip(box);
    const nodes = U.$$('.net__node', box), links = U.$$('.net__link', box);
    function shock(s) {
      const dist = N.map(() => 9); dist[s] = 0;
      for (let pass = 0; pass < 3; pass++) L.forEach(([a, b]) => { dist[b] = Math.min(dist[b], dist[a] + 1); dist[a] = Math.min(dist[a], dist[b] + 1); });
      nodes.forEach((n, i) => { n.classList.toggle('is-src', i === s); n.classList.remove('is-1', 'is-2'); });
      links.forEach(l => l.classList.remove('is-hot'));
      links.forEach((l, i) => { if (L[i].includes(s)) l.classList.add('is-hot'); });
      setTimeout(() => nodes.forEach((n, i) => n.classList.toggle('is-1', dist[i] === 1)), 350);
      setTimeout(() => {
        nodes.forEach((n, i) => n.classList.toggle('is-2', dist[i] === 2));
        links.forEach((l, i) => { const [a, b] = L[i]; if (Math.min(dist[a], dist[b]) === 1 && Math.max(dist[a], dist[b]) === 2) l.classList.add('is-hot'); });
      }, 900);
      const d1 = dist.filter(d => d === 1).length, d2 = dist.filter(d => d === 2).length;
      cap.innerHTML = `<b>Market ${N[s][0]} takes a shock.</b> ${d1} directly connected market${d1 === 1 ? '' : 's'} face${d1 === 1 ? 's' : ''} more uncertainty first, then ${d2} more through them. The more connections, the further trouble can travel.`;
      SFX.play('pop');
    }
    nodes.forEach((n, i) => {
      n.addEventListener('click', () => shock(i));
      n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shock(i); } });
    });
  }

  /* ---- Opportunity Radar (CONFIG.radar) ------------------------------------------------- */
  const STATUS = { open: ['Applications open', 'open'], soon: ['Closing soon', 'soon'], watch: ['Worth watching', 'watch'] };
  function initRadar(root) {
    const list = U.$('.radar__list', root), chips = U.$$('[data-cat]', root);
    const items = CONFIG.radar || [];
    list.innerHTML = items.map(o => {
      const [lbl, cls] = STATUS[o.status] || STATUS.watch;
      return `<article class="opp" data-cat="${UI.esc(o.cat)}">
        <h4><small>${UI.esc(o.org)}</small>${UI.esc(o.title)}</h4><span class="status status--${cls}">${lbl}</span>
        <p>${UI.esc(o.text)}</p>
        <div class="opp__foot"><span>For ${UI.esc(o.who)} · checked ${UI.esc(o.checked)}</span>${o.link ? `<a href="${UI.esc(o.link)}" target="_blank" rel="noopener">Official page ${Icons.svg('external')}</a>` : ''}</div>
      </article>`;
    }).join('');
    const cards = U.$$('.opp', list), empty = U.$('[data-radar-empty]', root);
    function filter(cat) {
      chips.forEach(c => c.classList.toggle('is-on', c.dataset.cat === cat));
      let n = 0;
      cards.forEach(c => { const on = cat === 'all' || c.dataset.cat === cat; c.hidden = !on; if (on) n++; });
      if (empty) empty.hidden = n > 0;
      const chip = chips.find(c => c.dataset.cat === cat), next = U.$('[data-radar-next]', root);
      if (next && chip) next.textContent = chip.dataset.next || '';
    }
    chips.forEach(c => c.addEventListener('click', () => { filter(c.dataset.cat); SFX.play('click'); }));
    filter(root.dataset.radar || 'all');
  }

  /* ---- Christmas: tap the ornaments, open the gift ------------------------------------------ */
  function initScene(scene) {
    const cap = U.$('.xscene__cap', scene);
    U.$$('.orn', scene).forEach(o => o.addEventListener('click', () => {
      o.classList.add('is-seen');
      cap.innerHTML = `<small>${UI.esc(o.dataset.kick || '')}</small><b>${UI.esc(o.dataset.title || '')}</b>${UI.esc(o.dataset.text || '')}`;
      SFX.play('chime');
      Confetti.fromEl(o, { count: 14, power: 5, spread: 120, colors: ['#C8A951', '#E8D08A', '#fff'] });
    }));
  }
  function initGift(g) {
    const box = U.$('.gift__box', g);
    box.addEventListener('click', () => {
      if (g.classList.contains('is-open')) return;
      g.classList.add('is-open');
      SFX.play('whoosh'); setTimeout(() => SFX.play('win'), 380);
      setTimeout(() => Confetti.fromEl(box, { count: 90, spread: 110, power: 13, colors: ['#C8A951', '#E8D08A', '#fff', '#A8475A'] }), 300);
      Store.set('gift', true);
    });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.click(); } });
    if (Store.get('gift')) g.classList.add('is-open');
  }

  /* ---- small things ------------------------------------------------------------------------- */
  function initBag(bag) {
    const out = U.$('.bag__out', bag.parentElement), btns = U.$$('button', bag);
    const key = 'bag';
    let sel = Store.get(key, []);
    const paint = () => {
      btns.forEach(b => b.classList.toggle('is-on', sel.includes(b.dataset.item)));
      if (!out) return;
      if (!sel.length) out.innerHTML = 'Pick the five things you never leave home without.';
      else if (sel.length < 5) out.innerHTML = `<b>${sel.length} of 5 packed.</b> ${UI.esc(btns.find(b => b.dataset.item === sel[sel.length - 1]).dataset.line || '')}`;
      else out.innerHTML = `<b>Bag packed:</b> ${sel.map(UI.esc).join(', ')}. ${UI.esc(bag.dataset.done || '')}`;
    };
    btns.forEach(b => b.addEventListener('click', () => {
      const it = b.dataset.item;
      if (sel.includes(it)) sel = sel.filter(x => x !== it);
      else if (sel.length < 5) sel.push(it);
      else { SFX.play('fail'); return; }
      Store.set(key, sel); paint(); SFX.play(sel.includes(it) ? 'coin' : 'unpop');
      if (sel.length === 5) Confetti.fromEl(bag, { count: 50, power: 9, spread: 90 });
    }));
    paint();
  }
  function initChecklist(list) {
    const key = 'check.' + (list.dataset.check || 'default');
    const state = Store.get(key, {});
    U.$$('input', list).forEach((c, i) => {
      c.checked = !!state[i];
      c.addEventListener('change', () => {
        state[i] = c.checked; Store.set(key, state); SFX.play(c.checked ? 'coin' : 'unpop');
        if (U.$$('input', list).every(x => x.checked)) Confetti.fromEl(list, { count: 50, power: 9, spread: 90 });
      });
    });
  }
  /* Forms keep the reader's draft on their own device. They do not claim to have sent anything. */
  function initForm(form) {
    const key = 'form.' + (form.dataset.form || 'default');
    const fields = U.$$('input, textarea, select', form);
    const saved = Store.get(key, null);
    if (saved) fields.forEach((f, i) => { if (saved[i] != null) f.value = saved[i]; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!fields.some(f => f.value.trim())) { SFX.play('fail'); return; }
      Store.set(key, fields.map(f => f.value));
      form.classList.add('is-sent'); SFX.play('coin');
    });
    fields.forEach(f => f.addEventListener('input', () => form.classList.remove('is-sent')));
  }
  function initCopy(b) {
    b.addEventListener('click', async () => {
      const text = b.dataset.copy; SFX.play('click');
      try {
        if (navigator.share && b.dataset.nativeShare != null) { await navigator.share({ text, url: location.href }); return; }
        await navigator.clipboard.writeText(text);
        UI.toast({ kick: 'Copied', title: b.dataset.copied || 'Copied to your clipboard', text: 'Paste it anywhere.', icon: 'link', type: 'info', ms: 2400 });
      } catch (e) { UI.toast({ kick: 'Copy', title: 'Select and copy', text, icon: 'link', type: 'info', ms: 6000 }); }
    });
  }

  /* a one-question quiz made of chips: <div class="chipquiz"><div class="chips"><button class="chipbtn" data-ok>… */
  function initChipQuiz(q) {
    const chips = U.$$('.chipbtn', q), msg = U.$('.chipquiz__msg', q);
    chips.forEach(b => b.addEventListener('click', () => {
      if (q.classList.contains('is-done')) return;
      q.classList.add('is-done');
      chips.forEach(x => { if (x.dataset.ok != null) x.classList.add('is-right'); });
      const ok = b.dataset.ok != null;
      if (!ok) b.classList.add('is-wrong');
      if (msg) msg.hidden = false;
      SFX.play(ok ? 'coin' : 'fail');
      if (ok) Confetti.fromEl(b, { count: 36, power: 8, spread: 80 });
    }));
  }
  /* "your semester in one word": typed by the reader, shown back large, kept on their device */
  function initOneWord(box) {
    const input = U.$('input', box), out = U.$('output', box);
    const paint = () => { out.textContent = input.value.trim() || '\u2026'; };
    input.value = Store.get('oneword', '');
    input.addEventListener('input', () => { input.value = input.value.replace(/\s+/g, ''); Store.set('oneword', input.value); paint(); });
    paint();
  }

  function init() {
    U.$$('.pick').forEach(initPick);
    U.$$('.chipquiz').forEach(initChipQuiz);
    U.$$('.oneword').forEach(initOneWord);
    U.$$('.guessgroup').forEach(initGuessGroup);
    U.$$('.trust__row').forEach(initTrust);
    U.$$('.net').forEach(initNet);
    U.$$('[data-radar]').forEach(initRadar);
    U.$$('.xscene').forEach(initScene);
    U.$$('.gift').forEach(initGift);
    U.$$('.bag').forEach(initBag);
    U.$$('.checklist').forEach(initChecklist);
    U.$$('.form').forEach(initForm);
    U.$$('[data-copy]').forEach(initCopy);
    U.$$('[data-zoom]').forEach(n => n.addEventListener('click', e => {
      e.stopPropagation();
      UI.lightbox(n.dataset.zoom, n.dataset.caption || (n.querySelector('figcaption') || {}).textContent || '');
    }));
  }
  return { init, initPick };
})();
