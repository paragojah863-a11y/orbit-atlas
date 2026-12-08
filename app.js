(() => {
  'use strict';
  if (!window.ATLAS_DATA) return;

  const { planets, missions, quiz } = window.ATLAS_DATA;
  const STORAGE_KEY = 'orbit-atlas-saved-v1';
  const AU_KM = 149597870.7;      // kilometres in one astronomical unit
  const LIGHT_KM_S = 299792.458;  // speed of light

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // One lookup table for everything that can be opened or saved.
  const items = [
    ...planets.map((p) => ({ ...p, kind: 'planet', facts: [
      ['Type', p.typeLabel], ['Distance from Sun', `${p.au} AU (average)`], ['Year (one orbit)', p.year], ['Rotation (one spin)', p.day]] })),
    ...missions.map((m) => ({ ...m, kind: 'mission' }))
  ];
  const byId = Object.fromEntries(items.map((i) => [i.id, i]));

  /* ---------- Saved notes (localStorage, no account) ---------- */
  let saved = [];
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(stored)) saved = stored.filter((id) => byId[id]);
  } catch { /* storage unavailable: start empty */ }
  const persist = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* ignore */ } };

  let toastTimer;
  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2200);
  }

  function toggleSave(id) {
    const adding = !saved.includes(id);
    saved = adding ? [...saved, id] : saved.filter((s) => s !== id);
    persist();
    syncSaved();
    toast(adding ? `Saved ${byId[id].name}` : `Removed ${byId[id].name}`);
  }

  function renderSaved() {
    $('savedList').innerHTML = saved.length
      ? saved.map((id) => `<div class="saved-item">
          <button class="saved-item-open" type="button" data-open="${id}"><span>${esc(byId[id].name)}</span><small>${byId[id].kind === 'planet' ? 'PLANET' : 'MISSION'}</small></button>
          <button class="save-mini" type="button" data-save="${id}" aria-label="Remove ${esc(byId[id].name)} from saved notes">✕</button></div>`).join('')
      : '<p class="saved-empty">Nothing saved yet. Open a planet or mission and choose “Save this note” to keep it here.</p>';
  }

  function syncSaved() {
    $('savedCount').textContent = saved.length;
    renderSaved();
    document.querySelectorAll('[data-save]').forEach((b) => {
      const on = saved.includes(b.dataset.save);
      b.classList.toggle('is-saved', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (openId) {
      const on = saved.includes(openId);
      $('dialogSave').classList.toggle('is-saved', on);
      $('dialogSave').textContent = on ? 'Saved ✦ Remove from notes' : 'Save this note ✦';
    }
  }

  /* ---------- Planet explorer ---------- */
  let filter = 'all';
  let query = '';

  function renderPlanets(announce) {
    const q = query.trim().toLowerCase();
    const list = planets.filter((p) =>
      (filter === 'all' || p.type === filter) &&
      (!q || `${p.name} ${p.typeLabel} ${p.summary}`.toLowerCase().includes(q)));
    $('planetGrid').innerHTML = list.map((p) => `
      <article class="world-card">
        <button class="world-card-main" type="button" data-open="${p.id}" aria-label="Open field note: ${esc(p.name)}">
          <span class="world-card-meta"><span>${String(planets.indexOf(p) + 1).padStart(2, '0')}</span><span>${esc(p.typeLabel)}</span></span>
          <span class="planet-art planet-${p.id}" style="--planet-colour:${p.colour}"><span></span></span>
          <span class="world-card-bottom"><span><strong>${esc(p.name)}</strong><small>${p.au} AU from the Sun</small></span><span class="card-arrow" aria-hidden="true">↗</span></span>
        </button>
        <button class="save-mini" type="button" data-save="${p.id}" aria-label="Save ${esc(p.name)}">✦</button>
      </article>`).join('');
    $('planetEmpty').hidden = list.length > 0;
    if (announce) $('resultCount').textContent = `${list.length} ${list.length === 1 ? 'world' : 'worlds'} shown`;
    syncSaved();
  }

  $('searchInput').addEventListener('input', (e) => { query = e.target.value; renderPlanets(true); });
  $('planetFilters').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    filter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('active', c === chip);
      c.setAttribute('aria-pressed', String(c === chip));
    });
    renderPlanets(true);
  });

  /* ---------- Missions ---------- */
  $('missionList').innerHTML = missions.map((m) => `
    <article class="mission-row">
      <div class="mission-year">${esc(m.year)}</div>
      <div class="mission-main"><p class="eyebrow">${esc(m.kicker)}</p><h3>${esc(m.name)}</h3><p>${esc(m.summary)}</p></div>
      <div class="mission-actions">
        <button class="mission-open" type="button" data-open="${m.id}">Read field note</button>
        <button class="save-mini" type="button" data-save="${m.id}" aria-label="Save ${esc(m.name)}">✦</button>
      </div>
    </article>`).join('');

  /* ---------- Dialogs ---------- */
  const detail = $('detailDialog');
  const savedDialog = $('savedDialog');
  let openId = null;

  function setNoteParam(id) {
    try {
      const url = new URL(location.href);
      if (id) url.searchParams.set('note', id); else url.searchParams.delete('note');
      history.replaceState(null, '', url);
    } catch { /* some browsers block this on file:// */ }
  }

  function openDetail(id) {
    const it = byId[id];
    if (!it) return;
    openId = id;
    $('detailKicker').textContent = it.kind === 'planet' ? 'FIELD NOTE' : `MISSION NOTE · ${it.year}`;
    $('detailVisual').className = 'dialog-visual' + (it.kind === 'planet' ? ` planet-${id}` : '');
    $('detailVisual').innerHTML = it.kind === 'planet'
      ? `<i class="dialog-planet" style="--planet-colour:${it.colour}"></i>`
      : '<span class="mission-orbit-mark">✳</span>';
    $('detailTitle').textContent = it.name;
    $('detailSummary').textContent = it.summary;
    $('detailFacts').innerHTML = it.facts.map(([k, v]) => `<div class="fact-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
    $('detailSource').href = it.url;
    setNoteParam(id);
    syncSaved();
    if (!detail.open) detail.showModal();
  }

  detail.addEventListener('close', () => { openId = null; setNoteParam(null); });
  $('dialogClose').addEventListener('click', () => detail.close());
  $('savedClose').addEventListener('click', () => savedDialog.close());
  $('dialogSave').addEventListener('click', () => openId && toggleSave(openId));
  $('savedShortcut').addEventListener('click', () => { renderSaved(); savedDialog.showModal(); });

  // Clicking the dimmed backdrop closes a dialog.
  [detail, savedDialog].forEach((d) => d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  }));

  // One delegated handler covers cards, missions and the saved list.
  document.addEventListener('click', (e) => {
    const save = e.target.closest('[data-save]');
    const open = e.target.closest('[data-open]');
    if (save) {
      toggleSave(save.dataset.save);
      if (save.closest('#savedList')) $('savedClose').focus();
    } else if (open) {
      savedDialog.close();
      openDetail(open.dataset.open);
    }
  });

  // Press "/" to jump to search, like many docs sites.
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || document.querySelector('dialog[open]') || /^(input|textarea)$/i.test(document.activeElement.tagName)) return;
    e.preventDefault();
    $('searchInput').focus();
  });

  /* ---------- Distance converter ---------- */
  const num = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
  const lightTime = (s) => s < 60 ? `${num.format(s)} seconds` : s < 5400 ? `${num.format(s / 60)} minutes` : `${num.format(s / 3600)} hours`;

  function convert() {
    const au = parseFloat($('auInput').value);
    if (!(au >= 0)) {
      $('kmResult').textContent = 'Enter 0 or more';
      $('lightResult').textContent = '—';
      return;
    }
    const km = au * AU_KM;
    $('kmResult').textContent = km >= 1e9 ? `${num.format(km / 1e9)} billion km` : `${num.format(km / 1e6)} million km`;
    $('lightResult').textContent = lightTime(km / LIGHT_KM_S);
  }

  $('auInput').addEventListener('input', convert);
  $('auPresets').innerHTML = planets.map((p) => `<button class="filter-chip" type="button" data-au="${p.au}">${esc(p.name)}</button>`).join('');
  $('auPresets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-au]');
    if (!b) return;
    $('auInput').value = b.dataset.au;
    convert();
  });

  /* ---------- Quiz ---------- */
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let order = shuffle(quiz.map((_, i) => i));
  let pos = 0;
  let score = 0;
  let answered = false;

  function setFeedback(text, cls) {
    $('quizFeedback').textContent = text;
    $('quizFeedback').className = `quiz-feedback ${cls}`.trim();
  }

  function showQuestion() {
    const q = quiz[order[pos]];
    answered = false;
    $('quizProgress').textContent = `Question ${pos + 1} of ${order.length} · Score ${score}`;
    $('quizQuestion').textContent = q.q;
    $('quizOptions').innerHTML = q.options.map((o) => `<button type="button" data-answer="${esc(o)}">${esc(o)}</button>`).join('');
    setFeedback('Choose an answer to reveal the explanation.', '');
    $('nextQuestion').hidden = true;
  }

  $('quizOptions').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || answered) return;
    const q = quiz[order[pos]];
    const correct = btn.dataset.answer === q.answer;
    answered = true;
    if (correct) score++;
    [...$('quizOptions').children].forEach((b) => {
      b.disabled = true;
      if (b.dataset.answer === q.answer) b.classList.add('correct');
    });
    if (!correct) btn.classList.add('incorrect');
    setFeedback(`${correct ? 'Correct.' : `Not quite. The answer is ${q.answer}.`} ${q.why}`, correct ? 'good' : 'retry');
    $('quizProgress').textContent = `Question ${pos + 1} of ${order.length} · Score ${score}`;
    const last = pos === order.length - 1;
    $('nextQuestion').textContent = last ? `You scored ${score} of ${order.length}. Play again ↗` : 'Next question ↗';
    $('nextQuestion').hidden = false;
    $('nextQuestion').focus();
  });

  $('nextQuestion').addEventListener('click', () => {
    if (pos === order.length - 1) { order = shuffle(order); pos = 0; score = 0; } else { pos++; }
    showQuestion();
    $('quizOptions').firstElementChild.focus();
  });

  /* ---------- Navigation highlight ---------- */
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.nav-link')];
    const observer = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => {
        const on = l.getAttribute('href') === `#${en.target.id}`;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['explore', 'missions', 'toolkit'].forEach((id) => observer.observe($(id)));
  }

  /* ---------- Start ---------- */
  document.querySelectorAll('.filter-chip[data-filter]').forEach((c) => c.setAttribute('aria-pressed', String(c.classList.contains('active'))));
  renderPlanets(false);
  convert();
  showQuestion();
  const linked = new URLSearchParams(location.search).get('note');
  if (linked && byId[linked]) openDetail(linked);
})();
