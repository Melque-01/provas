'use strict';

const STORAGE_KEY = 'prova-aberta-v1';

const STATUS_LABELS = {
  empty: 'Em branco',
  correct: 'Certa',
  wrong: 'Errada',
  partial: 'Parcial',
  open: 'Aberta'
};

const TYPE_LABELS = {
  mc: 'Múltipla escolha',
  tf: 'Verdadeiro ou falso',
  short: 'Resposta curta',
  disc: 'Discursiva'
};

const GRADE_LABELS = {
  correct: 'Acertei',
  partial: 'Parcial',
  wrong: 'Errei'
};

const QUESTION_HINTS = {
  'bd-2026-31': "Tabela `ocorrencias(tipo, area_ha, situacao)`. Filtre `situacao = 'aberta'` e ordene por `area_ha DESC`.",
  'bd-2026-32': "Agrupe por `situacao`; use `AVG(area_ha)` e `round(..., 2)` para a média.",
  'bd-2026-33': "Junte `equipes` e `ocorrencias` por `equipe_id`; agrupe por equipe e filtre com `HAVING COUNT(*) > 2`.",
  'bd-2026-34': "Use `BEGIN;`, `DELETE FROM ocorrencias;`, um `SELECT COUNT(*)` para conferir e `ROLLBACK;` para desfazer.",
  'bd-2026-35': "Reprojete com `ST_Transform(geom, 4326)` e leia as coordenadas com `ST_X` e `ST_Y`.",
  'bd-2026-36': "Use `JOIN fazendas f ON ST_Within(n.geom, f.geom)` e mostre `n.nome` e `f.nome`.",
  'bd-2026-37': "A interseção de linha com polígono é uma linha: `ST_Length(ST_Intersection(c.geom, z.geom))`. Divida por 1000 e agrupe por zona.",
  'bd-2026-38': "Faça `ST_Buffer(geom, 500)` em cada nascente, `ST_Union` para fundir as faixas e `ST_Area` para medir. Divida por 10000.",
  'bd-2026-39': "Use `LEFT JOIN nascentes n ON ST_Contains(z.geom, n.geom)` e `COUNT(n.id)` para contar sem perder zonas vazias.",
  'bd-2026-40': "Use `CROSS JOIN LATERAL` com `ORDER BY n.geom <-> f.geom LIMIT 1` e calcule a distância com `ST_Distance`."
};

const QUESTION_BASE_CODE = {
  'bd-2026-31': ["ocorrencias(id, equipe_id, tipo, area_ha, situacao)", "-- situacao: 'aberta' ou 'fechada'"],
  'bd-2026-32': ["ocorrencias(id, equipe_id, tipo, area_ha, situacao)", "-- situacao: 'aberta' ou 'fechada'"],
  'bd-2026-33': ["equipes(id, nome, base)", "ocorrencias(id, equipe_id, tipo, area_ha, situacao)", "", "-- equipes de exemplo: Alfa, Bravo e Delta (Delta sem ocorrência)"],
  'bd-2026-34': ["ocorrencias(id, equipe_id, tipo, area_ha, situacao)"],
  'bd-2026-35': ["nascentes(id, nome, vazao, geom)", "-- geom em EPSG 31982"],
  'bd-2026-36': ["nascentes(id, nome, vazao, geom)", "fazendas(id, nome, geom)"],
  'bd-2026-37': ["zonas(id, nome, moradores, geom)", "corregos(id, nome, geom)"],
  'bd-2026-38': ["nascentes(id, nome, vazao, geom)", "-- geom em EPSG 31982"],
  'bd-2026-39': ["zonas(id, nome, moradores, geom)", "nascentes(id, nome, vazao, geom)"],
  'bd-2026-40': ["nascentes(id, nome, vazao, geom)", "fazendas(id, nome, geom)"]
};

const state = {
  active: 'bd',
  mode: 'quiz',
  theme: 'light',
  answers: {},
  practice: {}
};

const QUESTION_MAP = {};
Object.values(QUIZ_DATA).forEach((subject) => {
  subject.sections.forEach((section) => {
    section.questions.forEach((question) => {
      QUESTION_MAP[question.id] = question;
    });
  });
});

const EXERCISE_MAP = {};
Object.values(STUDY_DATA).forEach((subject) => {
  subject.sections.forEach((section) => {
    section.blocks.forEach((block) => {
      if (block.exercise) EXERCISE_MAP[block.exercise.id] = block.exercise;
    });
  });
});

const els = {
  subjectTabs: document.getElementById('subjectTabs'),
  railEyebrow: document.getElementById('railEyebrow'),
  railTitle: document.getElementById('railTitle'),
  railSubtitle: document.getElementById('railSubtitle'),
  scoreRing: document.getElementById('scoreRing'),
  scoreValue: document.getElementById('scoreValue'),
  scoreTotal: document.getElementById('scoreTotal'),
  scoreLabel: document.getElementById('scoreLabel'),
  scoreDetail: document.getElementById('scoreDetail'),
  scorePanel: document.getElementById('scorePanel'),
  progressPanel: document.getElementById('progressPanel'),
  progressText: document.getElementById('progressText'),
  progressBar: document.getElementById('progressBar'),
  answerSheetPanel: document.getElementById('answerSheetPanel'),
  railNote: document.getElementById('railNote'),
  sectionNav: document.getElementById('sectionNav'),
  studyToc: document.getElementById('studyToc'),
  answerSheet: document.getElementById('answerSheet'),
  sheetCount: document.getElementById('sheetCount'),
  coverEyebrow: document.getElementById('coverEyebrow'),
  coverTitle: document.getElementById('coverTitle'),
  coverDescription: document.getElementById('coverDescription'),
  coverQuestionCount: document.getElementById('coverQuestionCount'),
  coverRule: document.getElementById('coverRule'),
  coverLeadLabel: document.getElementById('coverLeadLabel'),
  quizSections: document.getElementById('quizSections'),
  gabarito: document.getElementById('gabarito'),
  keyContent: document.getElementById('keyContent'),
  themeBtn: document.getElementById('themeBtn'),
  printBtn: document.getElementById('printBtn'),
  resetBtn: document.getElementById('resetBtn'),
  resetDialog: document.getElementById('resetDialog'),
  modeQuiz: document.getElementById('modeQuiz'),
  modeStudy: document.getElementById('modeStudy'),
  keyBtn: document.getElementById('keyBtn'),
  practiceBtn: document.getElementById('practiceBtn'),
  startBtn: document.getElementById('startBtn'),
  backToTop: document.getElementById('backToTop'),
  toast: document.getElementById('toast')
};

let sectionObserver = null;
let toastTimer = null;
let saveTimer = null;
let printDetailsState = [];
let printSavedTheme = null;
const desktopQuery = window.matchMedia('(min-width: 761px)');

/* Storage */

function loadState() {
  let themeFromStorage = false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        state.theme = 'dark';
      }
      return;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;

    if (parsed.active && QUIZ_DATA[parsed.active]) {
      state.active = parsed.active;
    }

    if (parsed.mode === 'study' || parsed.mode === 'quiz') {
      state.mode = parsed.mode;
    }

    if (parsed.theme === 'light' || parsed.theme === 'dark') {
      state.theme = parsed.theme;
      themeFromStorage = true;
    }

    if (parsed.answers && typeof parsed.answers === 'object') {
      Object.entries(parsed.answers).forEach(([id, answer]) => {
        if (QUESTION_MAP[id] && answer && typeof answer === 'object') {
          state.answers[id] = answer;
        }
      });
    }

    if (parsed.practice && typeof parsed.practice === 'object') {
      Object.entries(parsed.practice).forEach(([id, done]) => {
        if (EXERCISE_MAP[id]) {
          state.practice[id] = Boolean(done);
        }
      });
    }
  } catch (error) {
    console.warn('Não foi possível carregar o progresso salvo.', error);
  }

  if (!themeFromStorage && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Não foi possível salvar o progresso.', error);
  }
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveState, 300);
}

/* Formatting */

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

function formatInline(value) {
  let html = escapeHtml(value);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return html;
}

function formatScore(value) {
  if (Number.isInteger(value)) return String(value);
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
}

function padNumber(value) {
  return String(value).padStart(2, '0');
}

/* Subject helpers */

function getSubject() {
  return QUIZ_DATA[state.active];
}

function getQuestions(subject = getSubject()) {
  return subject.sections.flatMap((section) => section.questions);
}

function getStatus(question) {
  const answer = state.answers[question.id];
  if (!answer) return 'empty';

  if (question.type === 'mc' || question.type === 'tf') {
    return answer.correct ? 'correct' : 'wrong';
  }

  if (answer.grade) {
    if (answer.grade === 'correct') return 'correct';
    if (answer.grade === 'partial') return 'partial';
    return 'wrong';
  }

  if ((answer.text && answer.text.trim()) || answer.revealed) {
    return 'open';
  }

  return 'empty';
}

function isAnswered(question) {
  const answer = state.answers[question.id];
  if (!answer) return false;

  if (question.type === 'mc' || question.type === 'tf') return true;

  return Boolean((answer.text && answer.text.trim()) || answer.revealed || answer.grade);
}

function getSectionAnsweredCount(section) {
  return section.questions.filter(isAnswered).length;
}

function isObjectiveQuestion(question) {
  return question.type === 'mc' || question.type === 'tf';
}

function getQuestionTotals(subject = getSubject()) {
  const questions = getQuestions(subject);
  const objective = questions.filter(isObjectiveQuestion).length;
  return { total: questions.length, objective, written: questions.length - objective };
}

/* Rendering */

function syncAnswerSheetOpen() {
  els.answerSheetPanel.open = desktopQuery.matches;
}

function renderSubjectTabs() {
  els.subjectTabs.innerHTML = Object.values(QUIZ_DATA)
    .map((subject, index) => {
      const active = subject.id === state.active;
      return `
        <button class="subject-tab${active ? ' is-active' : ''}" type="button" data-subject="${subject.id}" aria-pressed="${active}">
          <span class="subject-index">${padNumber(index + 1)}</span>
          <span class="subject-name">${escapeHtml(subject.label)}</span>
        </button>
      `;
    })
    .join('');

  requestAnimationFrame(centerActiveSubjectTab);
}

function centerActiveSubjectTab() {
  const active = els.subjectTabs.querySelector('.subject-tab.is-active');
  if (!active) return;

  if (els.subjectTabs.scrollWidth <= els.subjectTabs.clientWidth) {
    els.subjectTabs.scrollLeft = 0;
    return;
  }

  const tabRect = active.getBoundingClientRect();
  const listRect = els.subjectTabs.getBoundingClientRect();
  const target = els.subjectTabs.scrollLeft +
    (tabRect.left - listRect.left) -
    (listRect.width - tabRect.width) / 2;

  els.subjectTabs.scrollLeft = Math.max(0, target);
}

function renderSubject() {
  const subject = getSubject();
  const study = STUDY_DATA[subject.id];
  const subjectIndex = Object.keys(QUIZ_DATA).indexOf(subject.id) + 1;
  const isStudy = state.mode === 'study';
  const totals = getQuestionTotals(subject);

  document.title = `${subject.label} — Prova Aberta`;

  els.railEyebrow.textContent = `Caderno ${padNumber(subjectIndex)}`;
  els.railTitle.textContent = subject.label;
  els.railSubtitle.textContent = isStudy ? 'Guia de estudo' : subject.subtitle;

  els.coverEyebrow.textContent = `Caderno ${padNumber(subjectIndex)} · ${subject.label}${isStudy ? ' · Guia' : ''}`;
  els.coverTitle.textContent = subject.title;
  els.coverDescription.textContent = isStudy
    ? study.intro
    : `${subject.description} Responda, receba o carimbo e confira os critérios.`;

  els.scoreTotal.textContent = `/${totals.total}`;
  els.coverQuestionCount.textContent = totals.total;
  els.coverRule.innerHTML = subject.sections
    .map((section) => `<span>${section.questions.length}</span> ${escapeHtml(section.title.toLowerCase())}`)
    .join(' <b>·</b> ');

  els.startBtn.textContent = isStudy ? 'Começar a estudar' : 'Começar pelo começo';
  els.startBtn.href = isStudy
    ? `#study-${study.sections[0].id}`
    : `#section-${subject.sections[0].id}`;
  els.practiceBtn.hidden = subject.id !== 'bd';

  updateModeControls();

  renderSubjectTabs();

  if (isStudy) {
    els.quizSections.innerHTML = renderStudy(subject);
    renderStudyToc(study);
    updatePracticeCount();
    els.gabarito.hidden = true;
    els.sectionNav.hidden = true;
    els.studyToc.hidden = false;
    els.scorePanel.hidden = true;
    els.progressPanel.hidden = true;
    els.answerSheetPanel.hidden = true;
    els.railNote.hidden = true;
    els.keyBtn.hidden = true;
    els.resetBtn.hidden = true;
    setupObserver(els.studyToc, study.sections, 'study');
    return;
  }

  renderSections(subject);
  renderSectionNav(subject);
  renderAnswerSheet(subject);
  renderKey(subject);
  updateProgress();

  els.gabarito.hidden = false;
  els.sectionNav.hidden = false;
  els.studyToc.hidden = true;
  els.scorePanel.hidden = false;
  els.progressPanel.hidden = false;
  els.answerSheetPanel.hidden = false;
  els.railNote.hidden = false;
  els.keyBtn.hidden = false;
  els.resetBtn.hidden = false;

  setupObserver(els.sectionNav, subject.sections, 'section');

  requestAnimationFrame(() => {
    document.querySelectorAll('.written-input').forEach(autoGrow);
  });
}

function renderStudy(subject) {
  const study = STUDY_DATA[subject.id];
  return study.sections
    .map((section, index) => {
      return `
        <section class="study-section" id="study-${section.id}" data-section="${section.id}" aria-labelledby="study-title-${section.id}">
          <div class="study-head">
            <p class="eyebrow">Bloco ${padNumber(index + 1)}</p>
            <h2 id="study-title-${section.id}">${escapeHtml(section.title)}</h2>
          </div>
          ${section.blocks.map(renderStudyBlock).join('')}
        </section>
      `;
    })
    .join('');
}

function renderStudyBlock(block) {
  if (block.practiceMeta) {
    const stats = getPracticeStats();
    return `
      <div class="practice-meta">
        <strong id="practiceCount">${stats.done}</strong> de
        <span id="practiceTotal">${stats.total}</span> exercícios feitos
      </div>
    `;
  }
  if (block.exercise) {
    return renderExercise(block.exercise);
  }
  if (block.code) {
    return `
      <pre class="study-code"><code>${escapeHtml(block.code.join('\n'))}</code></pre>
    `;
  }
  if (block.ul) {
    return `
      <ul class="study-list">
        ${block.ul.map((item) => `<li>${formatInline(item)}</li>`).join('')}
      </ul>
    `;
  }
  if (block.dl) {
    return `
      <dl class="study-dl">
        ${block.dl
          .map(([term, description]) => `
            <div class="study-dl-row">
              <dt>${formatInline(term)}</dt>
              <dd>${formatInline(description)}</dd>
            </div>
          `)
          .join('')}
      </dl>
    `;
  }
  if (block.note) {
    return `
      <aside class="study-aside">
        <p>${formatInline(block.note)}</p>
      </aside>
    `;
  }
  return `<p class="study-p">${formatInline(block.p)}</p>`;
}

function renderStudyToc(study) {
  els.studyToc.innerHTML = study.sections
    .map((section, index) => {
      return `
        <a href="#study-${section.id}" data-section-link="${section.id}">
          <span class="section-index">${padNumber(index + 1)}</span>
          <span class="section-name">${escapeHtml(section.title)}</span>
        </a>
      `;
    })
    .join('');
}

function getPracticeStats() {
  const study = STUDY_DATA[state.active];
  let total = 0;
  let done = 0;

  study.sections.forEach((section) => {
    section.blocks.forEach((block) => {
      if (!block.exercise) return;
      total += 1;
      if (state.practice[block.exercise.id]) done += 1;
    });
  });

  return { total, done };
}

function renderExercise(exercise) {
  const done = Boolean(state.practice[exercise.id]);
  return `
    <article class="exercise-card${done ? ' is-done' : ''}" id="ex-${exercise.id}">
      <div class="exercise-top">
        <span class="exercise-level">${escapeHtml(exercise.level)}</span>
        ${done ? '<span class="exercise-done-badge">feito</span>' : ''}
      </div>
      <h3>${escapeHtml(exercise.title)}</h3>
      <p class="exercise-prompt">${formatInline(exercise.prompt)}</p>
      <div class="exercise-actions">
        <button class="button button-small button-ghost" type="button" data-exercise-hint="${exercise.id}" aria-expanded="false">Ver dica</button>
        <button class="button button-small button-ghost" type="button" data-exercise-solution="${exercise.id}" aria-expanded="false">Ver solução</button>
        <button class="text-button" type="button" data-copy-solution="${exercise.id}">Copiar SQL</button>
        <label class="exercise-check">
          <input type="checkbox" data-exercise-done="${exercise.id}" ${done ? 'checked' : ''}>
          <span>Consegui fazer</span>
        </label>
      </div>
      <div class="exercise-hint" id="hint-${exercise.id}" hidden>${formatInline(exercise.hint)}</div>
      <pre class="study-code exercise-solution" id="sol-${exercise.id}" hidden><code>${escapeHtml(exercise.solution.join('\n'))}</code></pre>
    </article>
  `;
}

function updatePracticeCount() {
  const stats = getPracticeStats();
  const count = document.getElementById('practiceCount');
  const total = document.getElementById('practiceTotal');
  if (count) count.textContent = stats.done;
  if (total) total.textContent = stats.total;
}

function updateModeControls() {
  const isStudy = state.mode === 'study';
  els.modeQuiz.classList.toggle('is-active', !isStudy);
  els.modeQuiz.setAttribute('aria-pressed', String(!isStudy));
  els.modeStudy.classList.toggle('is-active', isStudy);
  els.modeStudy.setAttribute('aria-pressed', String(isStudy));
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const isDark = state.theme === 'dark';
  els.themeBtn.textContent = isDark ? 'Claro' : 'Escuro';
  els.themeBtn.setAttribute('aria-pressed', String(isDark));
  els.themeBtn.title = isDark ? 'Voltar para o modo claro' : 'Ir para o modo escuro';
}

function renderSections(subject) {
  els.quizSections.innerHTML = subject.sections
    .map((section, index) => {
      return `
        <section class="section-block" id="section-${section.id}" data-section="${section.id}" aria-labelledby="section-title-${section.id}">
          <div class="section-head">
            <div>
              <p class="eyebrow">Parte ${padNumber(index + 1)} · ${section.questions.length} questões</p>
              <h2 id="section-title-${section.id}">${escapeHtml(section.title)}</h2>
            </div>
            <span class="section-count" id="count-${section.id}">0/${section.questions.length}</span>
          </div>
          <div class="question-list">
            ${section.questions.map(renderQuestion).join('')}
          </div>
        </section>
      `;
    })
    .join('');
}

function renderQuestion(question) {
  const status = getStatus(question);
  const baseCode = QUESTION_BASE_CODE[question.id] || [];
  let body = '';

  if (question.type === 'mc') {
    body = renderMultipleChoice(question);
  } else if (question.type === 'tf') {
    body = renderTrueFalse(question);
  } else {
    body = renderWritten(question);
  }

  return `
    <article class="question-card" id="q-${question.id}" data-status="${status}" aria-labelledby="prompt-${question.id}">
      <header class="question-head">
        <span class="question-number" aria-hidden="true">${padNumber(question.number)}</span>
        <span class="question-type">${TYPE_LABELS[question.type]}</span>
        <span class="status-pill is-${status}">${STATUS_LABELS[status]}</span>
      </header>
      <div class="question-body">
        <p class="question-prompt" id="prompt-${question.id}">${formatInline(question.prompt)}</p>
        ${baseCode.length ? `
          <div class="question-base">
            <p class="question-base-label">Base para responder</p>
            <pre class="study-code question-code"><code>${escapeHtml(baseCode.join('\n'))}</code></pre>
          </div>
        ` : ''}
        ${body}
      </div>
    </article>
  `;
}

function renderMultipleChoice(question) {
  const answer = state.answers[question.id];

  const options = question.options
    .map((option) => {
      const isCorrect = Boolean(answer && option.key === question.answer);
      const isWrong = Boolean(answer && option.key === answer.value && !answer.correct);
      const classes = [isCorrect ? 'is-correct' : '', isWrong ? 'is-wrong' : ''].filter(Boolean).join(' ');

      return `
        <button class="option ${classes}" type="button" data-answer="${question.id}" data-value="${option.key}" ${answer ? 'disabled' : ''} aria-pressed="${answer ? String(answer.value === option.key) : 'false'}">
          <span class="option-key" aria-hidden="true">${option.key}</span>
          <span class="option-text">${formatInline(option.text)}</span>
          <span class="option-mark" aria-hidden="true"></span>
        </button>
      `;
    })
    .join('');

  return `
    <div class="options" role="group" aria-labelledby="prompt-${question.id}">
      ${options}
    </div>
    ${answer ? renderFeedback(question, answer) : ''}
  `;
}

function renderTrueFalse(question) {
  const answer = state.answers[question.id];
  const choices = [
    { value: 'true', key: 'V', label: 'Verdadeiro' },
    { value: 'false', key: 'F', label: 'Falso' }
  ];

  const options = choices
    .map((choice) => {
      const isCorrect = Boolean(answer && (choice.value === 'true') === question.answer);
      const isWrong = Boolean(answer && String(answer.value) === choice.value && !answer.correct);
      const classes = [isCorrect ? 'is-correct' : '', isWrong ? 'is-wrong' : ''].filter(Boolean).join(' ');

      return `
        <button class="option ${classes}" type="button" data-answer="${question.id}" data-value="${choice.value}" ${answer ? 'disabled' : ''} aria-pressed="${answer ? String(String(answer.value) === choice.value) : 'false'}">
          <span class="option-key" aria-hidden="true">${choice.key}</span>
          <span class="option-text">${choice.label}</span>
          <span class="option-mark" aria-hidden="true"></span>
        </button>
      `;
    })
    .join('');

  return `
    <div class="tf-grid" role="group" aria-labelledby="prompt-${question.id}">
      ${options}
    </div>
    ${answer ? renderFeedback(question, answer) : ''}
  `;
}

function renderWritten(question) {
  const answer = state.answers[question.id];
  const text = answer && typeof answer.text === 'string' ? answer.text : '';
  const revealed = Boolean(answer && answer.revealed);
  const hint = QUESTION_HINTS[question.id];

  return `
    <div class="written-answer">
      <label class="written-label" for="answer-${question.id}">Sua resposta</label>
      <textarea class="written-input" id="answer-${question.id}" data-answer-text="${question.id}" rows="4" placeholder="Escreva com suas próprias palavras...">${escapeHtml(text)}</textarea>
      <div class="written-actions">
        ${hint ? `<button class="button button-small button-ghost" type="button" data-written-hint="${question.id}" aria-expanded="false">Ver dica</button>` : ''}
        <button class="button button-small button-ghost" type="button" data-reveal="${question.id}">${revealed ? 'Ocultar critérios' : 'Conferir critérios'}</button>
        <span class="written-hint">${text.trim() ? 'Salvo automaticamente' : 'A correção é uma autoavaliação'}</span>
      </div>
      ${hint ? `<div class="exercise-hint question-hint" id="hint-${question.id}" hidden>${formatInline(hint)}</div>` : ''}
      <div class="criteria-container">${revealed ? renderCriteria(question, answer) : ''}</div>
    </div>
  `;
}

function renderFeedback(question, answer) {
  const correctAnswer = question.type === 'tf'
    ? (question.answer ? 'Verdadeiro' : 'Falso')
    : question.answer;

  const title = answer.correct ? 'Resposta correta.' : `A correta é ${correctAnswer}.`;

  return `
    <div class="feedback ${answer.correct ? 'feedback-correct' : 'feedback-wrong'}" role="status" tabindex="-1">
      <span class="stamp" aria-hidden="true">${answer.correct ? 'Certo' : 'Errado'}</span>
      <div class="feedback-copy">
        <strong>${title}</strong>
        <p>${formatInline(question.explanation)}</p>
      </div>
    </div>
  `;
}

function renderAnswerContent(text) {
  const parts = [];
  const pattern = /```(?:sql)?\s*\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    const before = text.slice(lastIndex, match.index).trim();
    if (before) parts.push(`<p class="criteria-text">${formatInline(before)}</p>`);
    parts.push(`<pre class="study-code criteria-code"><code>${escapeHtml(match[1].trim())}</code></pre>`);
    lastIndex = pattern.lastIndex;
  }

  const tail = text.slice(lastIndex).trim();
  if (tail) parts.push(`<p class="criteria-text">${formatInline(tail)}</p>`);

  return parts.join('');
}

function renderCriteria(question, answer) {
  const grade = answer && answer.grade ? answer.grade : null;

  return `
    <div class="criteria" tabindex="-1">
      <p class="criteria-label">Critérios de correção</p>
      ${renderAnswerContent(question.answer)}
      <div class="self-grade" role="group" aria-label="Autoavaliação da questão ${question.number}">
        ${Object.entries(GRADE_LABELS)
          .map(([value, label]) => `
            <button class="grade-button${grade === value ? ' is-active' : ''}" type="button" data-grade="${question.id}" data-value="${value}" aria-pressed="${grade === value}">
              ${label}
            </button>
          `)
          .join('')}
      </div>
      <p class="criteria-note">Compare sua resposta com os pontos acima e marque como você se saiu.</p>
    </div>
  `;
}

function renderSectionNav(subject) {
  els.sectionNav.innerHTML = subject.sections
    .map((section, index) => {
      return `
        <a href="#section-${section.id}" data-section-link="${section.id}">
          <span class="section-index">${padNumber(index + 1)}</span>
          <span class="section-name">${escapeHtml(section.title)}</span>
          <span class="section-fraction" id="nav-count-${section.id}">0/${section.questions.length}</span>
        </a>
      `;
    })
    .join('');
}

function renderAnswerSheet(subject) {
  els.answerSheet.innerHTML = getQuestions(subject)
    .map((question) => {
      const status = getStatus(question);
      return `
        <button class="sheet-cell is-${status}" type="button" data-goto="${question.id}" aria-label="Questão ${question.number} — ${STATUS_LABELS[status]}" title="Questão ${question.number} — ${STATUS_LABELS[status]}">
          ${question.number}
        </button>
      `;
    })
    .join('');
}

function renderKey(subject) {
  const allQuestions = getQuestions(subject);
  const objectiveQuestions = allQuestions.filter(isObjectiveQuestion);
  const writtenQuestions = allQuestions.filter((question) => !isObjectiveQuestion(question));
  const mcCount = allQuestions.filter((question) => question.type === 'mc').length;
  const tfCount = allQuestions.filter((question) => question.type === 'tf').length;
  const shortCount = allQuestions.filter((question) => question.type === 'short').length;
  const discCount = allQuestions.filter((question) => question.type === 'disc').length;

  const objectiveRows = objectiveQuestions
    .map((question) => {
      const answer = question.type === 'tf'
        ? (question.answer ? 'V' : 'F')
        : question.answer;

      return `
        <tr>
          <td>${question.number}</td>
          <td>${answer}</td>
          <td>${formatInline(question.explanation)}</td>
        </tr>
      `;
    })
    .join('');

  const writtenItems = writtenQuestions
    .map((question) => {
      return `
        <article class="key-item">
          <div class="key-item-head">
            <span class="key-item-num">${padNumber(question.number)}</span>
            <p class="key-item-prompt">${formatInline(question.prompt)}</p>
          </div>
          <div class="key-item-answer">${renderAnswerContent(question.answer)}</div>
        </article>
      `;
    })
    .join('');

  els.keyContent.innerHTML = `
    <div class="key-overview">
      <div><span>Objetivas</span><strong>${objectiveQuestions.length}</strong></div>
      <div><span>Escritas</span><strong>${writtenQuestions.length}</strong></div>
      <div><span>Total</span><strong>${allQuestions.length}</strong></div>
    </div>
    <div class="key-toolbar">
      <button class="text-button" type="button" data-toggle-key="open">Abrir tudo</button>
      <button class="text-button" type="button" data-toggle-key="close">Fechar tudo</button>
    </div>
    <details class="key-details" id="key-objective">
      <summary>
        <span>Respostas objetivas</span>
        <span class="summary-meta">${mcCount} múltipla escolha + ${tfCount} V/F</span>
      </summary>
      <div class="key-table-wrap">
        <table class="key-table">
          <thead>
            <tr><th>Questão</th><th>Resposta</th><th>Comentário</th></tr>
          </thead>
          <tbody>${objectiveRows}</tbody>
        </table>
      </div>
    </details>
    ${writtenQuestions.length ? `
      <details class="key-details" id="key-written">
        <summary>
          <span>Critérios das escritas</span>
          <span class="summary-meta">${shortCount} curtas + ${discCount} discursivas</span>
        </summary>
        <div class="key-written">${writtenItems}</div>
      </details>
    ` : ''}
  `;
}

/* Progress and score */

function updateProgress() {
  const subject = getSubject();
  const questions = getQuestions(subject);

  let objectiveAnswered = 0;
  let objectiveCorrect = 0;
  let writtenAnswered = 0;
  let writtenGraded = 0;
  let writtenScore = 0;

  questions.forEach((question) => {
    const answer = state.answers[question.id];

    if (isObjectiveQuestion(question)) {
      if (answer) {
        objectiveAnswered += 1;
        if (answer.correct) objectiveCorrect += 1;
      }
      return;
    }

    if (answer && ((answer.text && answer.text.trim()) || answer.revealed || answer.grade)) {
      writtenAnswered += 1;
    }

    if (answer && answer.grade) {
      writtenGraded += 1;
      if (answer.grade === 'correct') writtenScore += 1;
      if (answer.grade === 'partial') writtenScore += 0.5;
    }
  });

  const answered = objectiveAnswered + writtenAnswered;
  const totalScore = objectiveCorrect + writtenScore;
  const totals = getQuestionTotals(subject);
  const percentage = Math.min(100, (totalScore / totals.total) * 100);

  els.scoreValue.textContent = formatScore(totalScore);
  els.scoreRing.style.setProperty('--pct', percentage);
  els.scoreRing.setAttribute('aria-label', `Nota ${formatScore(totalScore)} de ${totals.total}`);

  els.progressText.textContent = `${answered}/${totals.total}`;
  els.progressBar.style.width = `${(answered / totals.total) * 100}%`;
  els.sheetCount.textContent = `${answered}/${totals.total}`;

  if (objectiveAnswered === totals.objective && writtenGraded === totals.written) {
    els.scoreLabel.textContent = 'Resultado final';
  } else if (totalScore > 0) {
    els.scoreLabel.textContent = 'Nota parcial';
  } else {
    els.scoreLabel.textContent = 'Comece por aqui';
  }

  if (totals.written === 0) {
    els.scoreDetail.textContent = `Objetivas ${objectiveCorrect}/${totals.objective}`;
  } else if (writtenGraded > 0) {
    els.scoreDetail.textContent = `Objetivas ${objectiveCorrect}/${totals.objective} · Escritas ${formatScore(writtenScore)}/${totals.written}`;
  } else {
    els.scoreDetail.textContent = `Objetivas ${objectiveCorrect}/${totals.objective} · Escritas aguardando autoavaliação`;
  }

  subject.sections.forEach((section) => {
    const count = getSectionAnsweredCount(section);
    const sectionCount = document.getElementById(`count-${section.id}`);
    const navCount = document.getElementById(`nav-count-${section.id}`);
    if (sectionCount) sectionCount.textContent = `${count}/${section.questions.length}`;
    if (navCount) navCount.textContent = `${count}/${section.questions.length}`;
  });

  els.answerSheet.querySelectorAll('.sheet-cell').forEach((cell) => {
    const question = QUESTION_MAP[cell.dataset.goto];
    if (!question) return;
    const status = getStatus(question);
    cell.className = `sheet-cell is-${status}`;
    cell.setAttribute('aria-label', `Questão ${question.number} — ${STATUS_LABELS[status]}`);
    cell.title = `Questão ${question.number} — ${STATUS_LABELS[status]}`;
  });
}

/* Interactions */

function updateCardStatus(card, question) {
  const status = getStatus(question);
  card.dataset.status = status;
  const pill = card.querySelector('.status-pill');
  if (pill) {
    pill.className = `status-pill is-${status}`;
    pill.textContent = STATUS_LABELS[status];
  }
}

function handleChoice(question, value) {
  if (state.answers[question.id]) return;

  let storedValue;
  let correct;

  if (question.type === 'tf') {
    storedValue = value === 'true';
    correct = storedValue === question.answer;
  } else {
    storedValue = value;
    correct = value === question.answer;
  }

  state.answers[question.id] = { value: storedValue, correct };
  saveState();

  const card = document.getElementById(`q-${question.id}`);
  if (card) {
    card.querySelectorAll('.option').forEach((button) => {
      button.disabled = true;
      const buttonValue = button.dataset.value;
      const isCorrect = question.type === 'tf'
        ? (buttonValue === 'true') === question.answer
        : buttonValue === question.answer;
      const isSelected = buttonValue === value;

      button.classList.toggle('is-correct', isCorrect);
      button.classList.toggle('is-wrong', isSelected && !correct);
      button.setAttribute('aria-pressed', String(isSelected));
    });

    updateCardStatus(card, question);

    const body = card.querySelector('.question-body');
    const existingFeedback = body.querySelector('.feedback');
    if (existingFeedback) existingFeedback.remove();
    body.insertAdjacentHTML('beforeend', renderFeedback(question, state.answers[question.id]));

    const feedback = body.querySelector('.feedback');
    if (feedback) feedback.focus({ preventScroll: true });
  }

  updateProgress();
  showToast(correct ? 'Resposta certa. Carimbo aplicado.' : 'Resposta errada. Veja a correção.');
}

function handleReveal(questionId) {
  const question = QUESTION_MAP[questionId];
  if (!question) return;

  const answer = state.answers[questionId] || (state.answers[questionId] = {
    text: '',
    revealed: false,
    grade: null
  });

  answer.revealed = !answer.revealed;
  saveState();

  const card = document.getElementById(`q-${questionId}`);
  if (!card) return;

  const button = card.querySelector(`[data-reveal="${questionId}"]`);
  if (button) {
    button.textContent = answer.revealed ? 'Ocultar critérios' : 'Conferir critérios';
  }

  const container = card.querySelector('.criteria-container');
  if (container) {
    container.innerHTML = answer.revealed ? renderCriteria(question, answer) : '';
  }

  updateCardStatus(card, question);
  updateProgress();

  if (answer.revealed) {
    const criteria = card.querySelector('.criteria');
    if (criteria) criteria.focus({ preventScroll: true });
  }
}

function handleGrade(button) {
  const questionId = button.dataset.grade;
  const value = button.dataset.value;
  const question = QUESTION_MAP[questionId];
  const answer = state.answers[questionId];

  if (!question || !answer) return;

  answer.grade = answer.grade === value ? null : value;
  saveState();

  const card = document.getElementById(`q-${questionId}`);
  if (card) {
    card.querySelectorAll(`[data-grade="${questionId}"]`).forEach((gradeButton) => {
      const active = gradeButton.dataset.value === answer.grade;
      gradeButton.classList.toggle('is-active', active);
      gradeButton.setAttribute('aria-pressed', String(active));
    });
    updateCardStatus(card, question);
  }

  updateProgress();
  if (answer.grade) {
    showToast(`Autoavaliação: ${GRADE_LABELS[answer.grade]}.`);
  }
}

function handleTextInput(textarea) {
  const questionId = textarea.dataset.answerText;
  const question = QUESTION_MAP[questionId];
  if (!question) return;

  const answer = state.answers[questionId] || (state.answers[questionId] = {
    text: '',
    revealed: false,
    grade: null
  });

  answer.text = textarea.value;
  scheduleSave();
  autoGrow(textarea);

  const card = document.getElementById(`q-${questionId}`);
  if (card) {
    updateCardStatus(card, question);
    const hint = card.querySelector('.written-hint');
    if (hint) {
      hint.textContent = textarea.value.trim()
        ? 'Salvo automaticamente'
        : 'A correção é uma autoavaliação';
    }
  }

  updateProgress();
}

function autoGrow(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = `${Math.max(112, textarea.scrollHeight)}px`;
}

function gotoQuestion(questionId) {
  const card = document.getElementById(`q-${questionId}`);
  if (!card) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  card.classList.add('is-flash');
  window.setTimeout(() => card.classList.remove('is-flash'), 1200);
}

function switchSubject(subjectId) {
  if (!QUIZ_DATA[subjectId] || subjectId === state.active) return;

  state.active = subjectId;
  saveState();
  renderSubject();
  window.scrollTo({ top: 0, behavior: 'auto' });
  showToast(`Matéria: ${QUIZ_DATA[subjectId].label}.`);
}

function resetCurrentSubject() {
  const subject = getSubject();
  subject.sections.forEach((section) => {
    section.questions.forEach((question) => {
      delete state.answers[question.id];
    });
  });

  saveState();
  renderSubject();
  showToast('Respostas apagadas. Comece de novo.');
}

function setupObserver(container, items, prefix) {
  if (sectionObserver) sectionObserver.disconnect();

  const links = container.querySelectorAll('a');

  const setActive = (sectionId) => {
    links.forEach((link) => {
      const active = link.dataset.sectionLink === sectionId;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  setActive(items[0].id);

  if (!('IntersectionObserver' in window)) return;

  sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

    if (visible) setActive(visible.target.dataset.section);
  }, {
    rootMargin: '-10% 0px -70% 0px',
    threshold: 0
  });

  items.forEach((item) => {
    const element = document.getElementById(`${prefix}-${item.id}`);
    if (element) sectionObserver.observe(element);
  });
}

function setMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  saveState();
  renderSubject();
  window.scrollTo({ top: 0, behavior: 'auto' });
  showToast(mode === 'study' ? 'Modo estudar: guia aberto.' : 'Modo questionário.');
}

/* Toast, dialog and print */

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('SQL copiado.');
    return;
  } catch (error) {
    // file:// ou navegador sem clipboard API: usa fallback
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    showToast('SQL copiado.');
  } catch (error) {
    showToast('Não foi possível copiar o SQL.');
  }

  textarea.remove();
}

function openResetDialog() {
  els.resetDialog.returnValue = '';
  if (typeof els.resetDialog.showModal === 'function') {
    els.resetDialog.showModal();
    return;
  }

  if (window.confirm('Apagar as respostas desta matéria?')) {
    resetCurrentSubject();
  }
}

function openAllKeyDetails() {
  document.querySelectorAll('#keyContent details').forEach((details) => {
    details.open = true;
  });
}

/* Events */

els.subjectTabs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-subject]');
  if (button) switchSubject(button.dataset.subject);
});

els.modeQuiz.addEventListener('click', () => setMode('quiz'));

els.modeStudy.addEventListener('click', () => setMode('study'));

els.themeBtn.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
});

els.printBtn.addEventListener('click', () => {
  window.print();
});

els.resetBtn.addEventListener('click', openResetDialog);

els.resetDialog.addEventListener('close', () => {
  if (els.resetDialog.returnValue === 'confirm') {
    resetCurrentSubject();
  }
});

els.keyBtn.addEventListener('click', () => {
  window.setTimeout(openAllKeyDetails, 350);
});

els.practiceBtn.addEventListener('click', () => {
  if (state.mode !== 'study') {
    state.mode = 'study';
    saveState();
    renderSubject();
  }
  window.setTimeout(() => {
    const target = document.getElementById('study-praticar');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
});

els.backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('click', (event) => {
  const option = event.target.closest('.option[data-answer]');
  if (option) {
    const question = QUESTION_MAP[option.dataset.answer];
    if (question) handleChoice(question, option.dataset.value);
    return;
  }

  const writtenHint = event.target.closest('[data-written-hint]');
  if (writtenHint) {
    const panel = document.getElementById(`hint-${writtenHint.dataset.writtenHint}`);
    if (panel) {
      panel.hidden = !panel.hidden;
      writtenHint.setAttribute('aria-expanded', String(!panel.hidden));
      writtenHint.textContent = panel.hidden ? 'Ver dica' : 'Ocultar dica';
    }
    return;
  }

  const reveal = event.target.closest('[data-reveal]');
  if (reveal) {
    handleReveal(reveal.dataset.reveal);
    return;
  }

  const grade = event.target.closest('[data-grade]');
  if (grade) {
    handleGrade(grade);
    return;
  }

  const goto = event.target.closest('[data-goto]');
  if (goto) {
    gotoQuestion(goto.dataset.goto);
    return;
  }

  const hint = event.target.closest('[data-exercise-hint]');
  if (hint) {
    const panel = document.getElementById(`hint-${hint.dataset.exerciseHint}`);
    if (panel) {
      panel.hidden = !panel.hidden;
      hint.setAttribute('aria-expanded', String(!panel.hidden));
      hint.textContent = panel.hidden ? 'Ver dica' : 'Ocultar dica';
    }
    return;
  }

  const solution = event.target.closest('[data-exercise-solution]');
  if (solution) {
    const panel = document.getElementById(`sol-${solution.dataset.exerciseSolution}`);
    if (panel) {
      panel.hidden = !panel.hidden;
      solution.setAttribute('aria-expanded', String(!panel.hidden));
      solution.textContent = panel.hidden ? 'Ver solução' : 'Ocultar solução';
    }
    return;
  }

  const copy = event.target.closest('[data-copy-solution]');
  if (copy) {
    const exercise = EXERCISE_MAP[copy.dataset.copySolution];
    if (exercise) copyText(exercise.solution.join('\n'));
    return;
  }

  const toggleKey = event.target.closest('[data-toggle-key]');
  if (toggleKey) {
    const open = toggleKey.dataset.toggleKey === 'open';
    document.querySelectorAll('#keyContent details').forEach((details) => {
      details.open = open;
    });
  }
});

document.addEventListener('input', (event) => {
  if (event.target.matches('.written-input')) {
    handleTextInput(event.target);
  }
});

document.addEventListener('change', (event) => {
  const checkbox = event.target.closest('[data-exercise-done]');
  if (!checkbox) return;

  const id = checkbox.dataset.exerciseDone;
  state.practice[id] = checkbox.checked;
  saveState();

  const card = document.getElementById(`ex-${id}`);
  if (card) {
    card.classList.toggle('is-done', checkbox.checked);
    const top = card.querySelector('.exercise-top');
    let badge = card.querySelector('.exercise-done-badge');
    if (checkbox.checked && !badge && top) {
      badge = document.createElement('span');
      badge.className = 'exercise-done-badge';
      badge.textContent = 'feito';
      top.appendChild(badge);
    } else if (!checkbox.checked && badge) {
      badge.remove();
    }
  }

  updatePracticeCount();
  showToast(checkbox.checked ? 'Exercício marcado como feito.' : 'Exercício desmarcado.');
});

window.addEventListener('beforeunload', saveState);

window.addEventListener('resize', () => {
  requestAnimationFrame(centerActiveSubjectTab);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(centerActiveSubjectTab);
}

desktopQuery.addEventListener('change', syncAnswerSheetOpen);

window.addEventListener('beforeprint', () => {
  printDetailsState = Array.from(document.querySelectorAll('details')).map((details) => details.open);
  printSavedTheme = document.documentElement.dataset.theme;
  document.documentElement.dataset.theme = 'light';
  document.querySelectorAll('details').forEach((details) => {
    details.open = true;
  });
});

window.addEventListener('afterprint', () => {
  document.documentElement.dataset.theme = printSavedTheme || state.theme;
  document.querySelectorAll('details').forEach((details, index) => {
    if (typeof printDetailsState[index] === 'boolean') {
      details.open = printDetailsState[index];
    }
  });
});

/* Init */

loadState();
if (!QUIZ_DATA[state.active]) state.active = 'bd';
applyTheme();
syncAnswerSheetOpen();
renderSubject();
