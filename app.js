(() => {
  'use strict';
  const data = window.ATLAS_DATA;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const savedKey = 'orbit-atlas-saved-v1';
  let saved = loadSaved();
  let activeFilter = 'all';
  let currentDetail = null;
  let quizIndex = 0;
  let quizAnswered = false;
  let toastTimer;

  function loadSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(savedKey) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveSaved() {
    try { localStorage.setItem(savedKey, JSON.stringify(saved)); }
    catch { showToast('Your browser could not save this note.'); }
    updateSavedCount();
  }
  function updateSavedCount() { $('#savedCount').textContent = String(saved.length); }
  function allItems() { return [...data.planets, ...data.missions]; }
  function isSaved(id) { return saved.includes(id); }
  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2400);
  }

  function renderPlanets() {
    const query = $('#searchInput').value.trim().toLowerCase();
    const planets = data.planets.filter(planet => {
      const matchesFilter = activeFilter === 'all' || planet.type === activeFilter;
      const matchesQuery = `${planet.name} ${planet.tagline} ${planet.family}`.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
    $('#planetGrid').innerHTML = planets.map(planet => `
      <article class="world-card" style="--planet-colour:${planet.colour}">
        <button class="world-card-main" type="button" data-open="${planet.id}" aria-label="Open ${planet.name} field note">
          <span class="world-card-meta"><span>${planet.order} / 08</span><span>${escapeText(planet.family)}</span></span>
          <span class="planet-art planet-${planet.id}" aria-hidden="true"><span></span></span>
          <span class="world-card-bottom"><span><strong>${escapeText(planet.name)}</strong><small>${escapeText(planet.tagline)}</small></span><span class="card-arrow" aria-hidden="true">↗</span></span>
        </button>
        <button class="save-mini ${isSaved(planet.id) ? 'is-saved' : ''}" type="button" data-save="${planet.id}" aria-label="${isSaved(planet.id) ? 'Remove' : 'Save'} ${planet.name}" aria-pressed="${isSaved(planet.id)}">${isSaved(planet.id) ? '✦' : '＋'}</button>
      </article>`).join('');
    $('#planetEmpty').hidden = planets.length !== 0;
  }

  function renderMissions() {
    $('#missionList').innerHTML = data.missions.map(mission => `
      <article class="mission-row">
        <div class="mission-year">${escapeText(mission.year)}</div>
        <div class="mission-main"><p class="eyebrow">${escapeText(mission.tag)} · ${escapeText(mission.destination)}</p><h3>${escapeText(mission.name)}</h3><p>${escapeText(mission.summary)}</p></div>
        <div class="mission-actions"><button class="mission-open" data-open="${mission.id}" type="button" aria-label="Read about ${mission.name}">Read field note ↗</button><button class="save-mini ${isSaved(mission.id) ? 'is-saved' : ''}" data-save="${mission.id}" type="button" aria-label="${isSaved(mission.id) ? 'Remove' : 'Save'} ${mission.name}" aria-pressed="${isSaved(mission.id)}">${isSaved(mission.id) ? '✦' : '＋'}</button></div>
      </article>`).join('');
  }

  function updateSavedButtons() {
    $$('[data-save]').forEach(button => {
      const active = isSaved(button.dataset.save);
      button.classList.toggle('is-saved', active);
      button.setAttribute('aria-pressed', String(active));
      const item = allItems().find(entry => entry.id === button.dataset.save);
      if (item) button.setAttribute('aria-label', `${active ? 'Remove' : 'Save'} ${item.name}`);
      button.textContent = active ? '✦' : '＋';
    });
  }

  function openDetail(id) {
    const item = allItems().find(entry => entry.id === id);
    if (!item) return;
    currentDetail = item;
    const isPlanet = data.planets.some(planet => planet.id === id);
    $('#detailKicker').textContent = isPlanet ? `${item.order} / 08 · ${item.family}` : `${item.year} · ${item.tag}`;
    $('#detailTitle').textContent = item.name;
    $('#detailSummary').textContent = item.summary || item.detail;
    $('#detailVisual').className = `dialog-visual ${isPlanet ? `planet-${item.id}` : 'mission-visual'}`;
    $('#detailVisual').innerHTML = isPlanet ? '<span class="dialog-planet"></span>' : `<span class="mission-orbit-mark">${item.number}</span>`;
    const facts = isPlanet ? item.facts : [['Mission era', item.year], ['Destination', item.destination], ['Mission focus', item.tag], ['More detail', item.detail]];
    $('#detailFacts').innerHTML = facts.map(([label, value]) => `<div class="fact-row"><span>${escapeText(label)}</span><strong>${escapeText(value)}</strong></div>`).join('');
    $('#detailSource').href = item.source;
    $('#detailSource').textContent = `${item.sourceLabel} ↗`;
    $('#dialogSave').textContent = isSaved(id) ? 'Saved to your notes ✓' : 'Save this note ✦';
    $('#dialogSave').classList.toggle('is-saved', isSaved(id));
    const dialog = $('#detailDialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function toggleSave(id) {
    if (!allItems().some(item => item.id === id)) return;
    if (isSaved(id)) { saved = saved.filter(value => value !== id); showToast('Removed from your saved notes.'); }
    else { saved.push(id); showToast('Added to your saved notes.'); }
    saveSaved();
    renderPlanets(); renderMissions(); updateSavedButtons();
    if ($('#savedDialog').open) renderSavedPanel();
    if (currentDetail?.id === id) {
      $('#dialogSave').textContent = isSaved(id) ? 'Saved to your notes ✓' : 'Save this note ✦';
      $('#dialogSave').classList.toggle('is-saved', isSaved(id));
    }
  }

  function renderSavedPanel() {
    const entries = saved.map(id => allItems().find(item => item.id === id)).filter(Boolean);
    const list = $('#savedList');
    if (!entries.length) {
      list.innerHTML = '<p class="saved-empty">Nothing saved yet. Open a planet or mission and tap “Save this note” to build your collection.</p>';
    } else {
      list.innerHTML = entries.map(item => `
        <div class="saved-item">
          <button class="saved-item-open" type="button" data-open="${item.id}">
            <span>${escapeText(item.name)}</span><small>${escapeText(item.family || item.tag)}</small>
          </button>
          <button class="save-mini is-saved" type="button" data-save="${item.id}" aria-label="Remove ${escapeText(item.name)} from saved notes" aria-pressed="true">✦</button>
        </div>`).join('');
    }
  }
  function showSaved() {
    renderSavedPanel();
    const dialog = $('#savedDialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function updateConverter() {
    const value = Number($('#auInput').value);
    if (!Number.isFinite(value) || value < 0) { $('#kmResult').textContent = 'Enter a positive value'; return; }
    const km = value * 149597870.7;
    const formatted = new Intl.NumberFormat('en', { maximumFractionDigits: km < 1000 ? 2 : 1 }).format(km);
    $('#kmResult').textContent = `${formatted} km`;
  }

  function renderQuiz() {
    const question = data.quiz[quizIndex];
    quizAnswered = false;
    $('#quizProgress').textContent = `QUESTION ${quizIndex + 1} OF ${data.quiz.length}`;
    $('#quizQuestion').textContent = question.question;
    $('#quizOptions').innerHTML = question.answers.map(answer => `<button type="button" data-answer="${escapeText(answer)}">${escapeText(answer)}</button>`).join('');
    $('#quizFeedback').textContent = 'Choose an answer to reveal the explanation.';
    $('#quizFeedback').className = 'quiz-feedback';
    $('#nextQuestion').textContent = quizIndex === data.quiz.length - 1 ? 'Start again ↗' : 'Next question ↗';
  }

  document.addEventListener('click', event => {
    const openButton = event.target.closest('[data-open]');
    const saveButton = event.target.closest('[data-save]');
    const answerButton = event.target.closest('[data-answer]');
    if (openButton) {
      if (openButton.closest('#savedDialog')) $('#savedDialog').close();
      openDetail(openButton.dataset.open);
    }
    if (saveButton) toggleSave(saveButton.dataset.save);
    if (answerButton && answerButton.closest('#quizOptions')) {
      if (quizAnswered) return;
      quizAnswered = true;
      const question = data.quiz[quizIndex];
      const correct = answerButton.dataset.answer === question.correct;
      $$('#quizOptions button').forEach(button => {
        button.disabled = true;
        if (button.dataset.answer === question.correct) button.classList.add('correct');
        else if (button === answerButton) button.classList.add('incorrect');
      });
      $('#quizFeedback').textContent = `${correct ? 'Correct.' : `Not quite — the answer is ${question.correct}.`} ${question.explanation}`;
      $('#quizFeedback').classList.add(correct ? 'good' : 'retry');
    }
  });

  $('#planetFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$('#planetFilters button').forEach(chip => chip.classList.toggle('active', chip === button));
    renderPlanets();
  });
  $('#searchInput').addEventListener('input', renderPlanets);
  $('#savedShortcut').addEventListener('click', showSaved);
  $('#savedClose').addEventListener('click', () => $('#savedDialog').close());
  $('#auInput').addEventListener('input', updateConverter);
  $('#dialogClose').addEventListener('click', () => $('#detailDialog').close());
  $('#dialogSave').addEventListener('click', () => { if (currentDetail) toggleSave(currentDetail.id); });
  $('#nextQuestion').addEventListener('click', () => { quizIndex = (quizIndex + 1) % data.quiz.length; renderQuiz(); });

  updateSavedCount(); renderPlanets(); renderMissions(); updateConverter(); renderQuiz();
})();
