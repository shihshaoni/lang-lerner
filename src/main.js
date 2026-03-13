import './style.css';

// ============================
// STATE
// ============================
let lessons = [];
let filteredLessons = [];
let currentFilter = 'all';
let currentMode = 'learn';
let selectedId = null;
let quizScore = 0;
let quizTotal = 0;
let currentQuizAnswer = '';

// ============================
// INIT
// ============================
async function init() {
  const res = await fetch('/data/a1_lessons.json');
  lessons = await res.json();
  filteredLessons = [...lessons];
  renderSidebar();
  bindEvents();
}

// ============================
// EVENT BINDING
// ============================
function bindEvents() {
  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      applyFilter();
    });
  });

  // Mode toggle
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      document.getElementById(`${currentMode}-view`).classList.add('active');
    });
  });

  // Quiz button
  document.getElementById('quiz-new-btn').addEventListener('click', generateQuiz);
}

// ============================
// FILTER & SIDEBAR
// ============================
function applyFilter() {
  filteredLessons = currentFilter === 'all'
    ? [...lessons]
    : lessons.filter(l => l.category === currentFilter);
  selectedId = null;
  renderSidebar();
  renderDetail();
}

function renderSidebar() {
  const list = document.getElementById('sidebar-list');
  document.getElementById('sidebar-count-num').textContent = filteredLessons.length;

  list.innerHTML = filteredLessons.map(lesson => {
    const icon = categoryIcon(lesson.category);
    const isActive = lesson.id === selectedId;
    let subtitle = '';
    const langs = lesson.languages;
    if (lesson.category === 'verb') {
      subtitle = `${langs.french.verb} · ${langs.spanish.verb} · ${langs.italian.verb}`;
    } else if (lesson.category === 'adjective') {
      const adjKeys = Object.keys(langs.french.adjectives || {});
      subtitle = adjKeys.map(k =>
        `${langs.french.adjectives[k].masculine_singular}/${langs.spanish.adjectives[k].masculine_singular}/${langs.italian.adjectives[k].masculine_singular}`
      ).join(', ');
    } else if (lesson.category === 'tense') {
      subtitle = langs.french.tense;
    } else if (lesson.category === 'noun') {
      subtitle = `${langs.french.word} · ${langs.spanish.word} · ${langs.italian.word}`;
    } else if (lesson.category === 'phrase') {
      subtitle = `${langs.french.phrase} · ${langs.spanish.phrase} · ${langs.italian.phrase}`;
    }

    return `
            <li class="sidebar-item ${isActive ? 'active' : ''}" data-id="${lesson.id}">
                <span class="item-icon">${icon}</span>
                <div class="item-text">
                    <span class="item-topic">${lesson.topic}</span>
                    <span class="item-subtitle">${subtitle}</span>
                </div>
                <span class="item-badge ${lesson.category}">${lesson.category}</span>
            </li>
        `;
  }).join('');

  list.querySelectorAll('.sidebar-item').forEach(item => {
    item.addEventListener('click', () => {
      selectedId = parseInt(item.dataset.id);
      list.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      renderDetail();
    });
  });
}

// ============================
// DETAIL PANEL
// ============================
function renderDetail() {
  const panel = document.getElementById('detail-panel');

  if (selectedId === null) {
    panel.innerHTML = `
            <div class="detail-empty">
                <span class="detail-empty-icon">👈</span>
                <p>Select a word from the list to begin</p>
            </div>
        `;
    return;
  }

  const lesson = lessons.find(l => l.id === selectedId);
  if (!lesson) return;
  panel.innerHTML = renderCard(lesson, 0);
}

function renderCard(lesson, index) {
  const delay = index * 0.06;
  const langs = lesson.languages;

  let columnsHTML = '';
  if (lesson.category === 'verb') {
    columnsHTML = renderVerbColumns(langs);
  } else if (lesson.category === 'adjective') {
    columnsHTML = renderAdjectiveColumns(langs);
  } else if (lesson.category === 'tense') {
    columnsHTML = renderTenseColumns(lesson);
  } else if (lesson.category === 'noun') {
    columnsHTML = renderNounColumns(langs);
  } else if (lesson.category === 'phrase') {
    columnsHTML = renderPhraseColumns(langs);
  }

  return `
    <article class="lesson-card" style="animation-delay: ${delay}s">
      <div class="card-header">
        <span class="card-badge ${lesson.category}">${lesson.category}</span>
        <span class="card-topic">${lesson.topic}</span>
        <span class="card-level">${lesson.level}</span>
      </div>
      ${lesson.explanation ? `<p class="card-explanation">${lesson.explanation}</p>` : ''}
      ${lesson.grammar_comparison ? `<div class="card-grammar"><strong>📝 Comparison:</strong> ${lesson.grammar_comparison}</div>` : ''}
      <div class="lang-columns">
        ${columnsHTML}
      </div>
    </article>
  `;
}

// ============================
// VERB COLUMNS
// ============================
function renderVerbColumns(langs) {
  return ['french', 'spanish', 'italian'].map(lang => {
    const d = langs[lang];
    const flag = langFlag(lang);
    const conjRows = Object.entries(d.conjugation)
      .map(([pron, form]) => `<tr><td>${pron}</td><td>${form}</td></tr>`)
      .join('');

    return `
      <div class="lang-column ${lang}">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        <div class="lang-verb">${d.verb} <button class="speak-btn" onclick="speak('${d.verb.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen">🔊</button></div>
        <table class="conj-table"><tbody>${conjRows}</tbody></table>
        <div class="lang-example">
          ${d.example}
          <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button>
          ${d.translation ? `<span class="translation">${d.translation}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================
// ADJECTIVE COLUMNS
// ============================
function renderAdjectiveColumns(langs) {
  return ['french', 'spanish', 'italian'].map(lang => {
    const d = langs[lang];
    const flag = langFlag(lang);

    let adjHTML = '';
    if (d.adjectives) {
      adjHTML = Object.entries(d.adjectives).map(([word, forms]) => {
        const rows = Object.entries(forms)
          .map(([form, val]) => `<tr><td>${form.replace(/_/g, ' ')}</td><td>${val}</td></tr>`)
          .join('');
        return `
          <div class="adj-group">
            <div class="adj-word">
              ${word}
            </div>
            <table class="conj-table"><tbody>${rows}</tbody></table>
          </div>
        `;
      }).join('');
    }

    return `
      <div class="lang-column ${lang}">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        ${adjHTML}
        <div class="lang-example">
          ${d.example}
          <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button>
          ${d.translation ? `<span class="translation">${d.translation}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================
// TENSE COLUMNS
// ============================
function renderTenseColumns(lesson) {
  const langs = lesson.languages;

  return ['french', 'spanish', 'italian'].map(lang => {
    const d = langs[lang];
    const flag = langFlag(lang);

    if (d.negation_structure) {
      return renderNegationColumn(lang, d, flag);
    }

    let endingsHTML = '';
    if (d.endings) {
      const rows = Object.entries(d.endings)
        .map(([pron, end]) => `<tr><td>${pron}</td><td>${end}</td></tr>`)
        .join('');
      endingsHTML = `
        <div class="endings-label">Endings</div>
        <table class="conj-table"><tbody>${rows}</tbody></table>
      `;
    }

    let conjExHTML = '';
    if (d.conjugated_example) {
      const rows = Object.entries(d.conjugated_example)
        .map(([pron, form]) => `<tr><td>${pron}</td><td>${form}</td></tr>`)
        .join('');
      conjExHTML = `
        <div class="endings-label">
          ${d.model_verb || 'Model'}
          ${d.model_verb ? `<button class="speak-btn-sm" onclick="speak('${d.model_verb.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen">🔊</button>` : ''}
        </div>
        <table class="conj-table"><tbody>${rows}</tbody></table>
      `;
    }

    return `
      <div class="lang-column ${lang}">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        <div class="lang-verb">${d.tense}</div>
        ${d.verb_group ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:0.6rem">${d.verb_group}</div>` : ''}
        ${endingsHTML}
        ${conjExHTML}
        <div class="lang-example">
          ${d.example}
          <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button>
          ${d.translation ? `<span class="translation">${d.translation}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function renderNegationColumn(lang, d, flag) {
  const examplesHTML = d.examples.map(ex => `
    <div class="neg-example-pair">
      <div class="aff">${ex.affirmative}</div>
      <div class="neg">${ex.negative}</div>
      <div class="trans">${ex.translation}</div>
    </div>
  `).join('');

  return `
    <div class="lang-column ${lang}">
      <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
      <div class="neg-structure">${d.negation_structure}</div>
      <div class="neg-rules">${d.rules}</div>
      <div class="neg-examples">${examplesHTML}</div>
    </div>
  `;
}

// ============================
// NOUN COLUMNS
// ============================
function renderNounColumns(langs) {
  return ['french', 'spanish', 'italian'].map(lang => {
    const d = langs[lang];
    const flag = langFlag(lang);
    return `
      <div class="lang-column ${lang}">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        <div class="lang-verb">${d.word} <button class="speak-btn" onclick="speak('${d.word}','${langCode(lang)}')" title="Listen">🔊</button></div>
        <table class="conj-table"><tbody>
          <tr><td>gender</td><td>${d.gender}</td></tr>
          <tr><td>plural</td><td>${d.plural}</td></tr>
        </tbody></table>
        <div class="lang-example">
          ${d.example}
          <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button>
          ${d.translation ? `<span class="translation">${d.translation}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================
// PHRASE COLUMNS
// ============================
function renderPhraseColumns(langs) {
  return ['french', 'spanish', 'italian'].map(lang => {
    const d = langs[lang];
    const flag = langFlag(lang);
    return `
      <div class="lang-column ${lang}">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        <div class="lang-verb">${d.phrase} <button class="speak-btn" onclick="speak('${d.phrase.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen">🔊</button></div>
        <table class="conj-table"><tbody>
          <tr><td>formal</td><td>${d.formal}</td></tr>
          <tr><td>informal</td><td>${d.informal}</td></tr>
        </tbody></table>
        <div class="lang-example">
          ${d.example}
          <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button>
          ${d.translation ? `<span class="translation">${d.translation}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ============================
// QUIZ ENGINE
// ============================
function generateQuiz() {
  const quizzable = lessons.filter(l => ['verb', 'adjective', 'noun', 'phrase'].includes(l.category));
  const lesson = quizzable[Math.floor(Math.random() * quizzable.length)];
  const langKeys = ['french', 'spanish', 'italian'];
  const hiddenLang = langKeys[Math.floor(Math.random() * 3)];

  const card = document.getElementById('quiz-card');
  currentQuizAnswer = lesson.languages[hiddenLang].example;

  const columnsHTML = langKeys.map(lang => {
    const d = lesson.languages[lang];
    const flag = langFlag(lang);
    const isHidden = lang === hiddenLang;

    if (isHidden) {
      return `
        <div class="quiz-lang-col hidden-lang">
          <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
          <div class="quiz-input-area">
            <input type="text" class="quiz-input" id="quiz-answer-input"
              placeholder="Type the example sentence..." autocomplete="off" />
            <button class="quiz-submit-btn" id="quiz-submit">Check Answer</button>
          </div>
        </div>
      `;
    }

    let visibleContent = `
        <div class="quiz-given-text">
          ${d.verb ? `<strong>${d.verb}</strong> <button class="speak-btn-sm" onclick="speak('${d.verb.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen">🔊</button><br/>` : ''}
          ${d.example} <button class="speak-btn-sm" onclick="speak('${d.example.replace(/'/g, "\\'")}','${langCode(lang)}')" title="Listen example">🔊</button><br/>
          <span style="color:var(--text-muted);font-size:0.8rem">${d.translation || ''}</span>
        </div>
      `;

    return `
      <div class="quiz-lang-col">
        <div class="lang-label ${lang}">${flag} ${capitalize(lang)}</div>
        ${visibleContent}
      </div>
    `;
  }).join('');

  card.innerHTML = `
    <div class="quiz-question-topic">${lesson.topic}</div>
    <div class="quiz-question-sub">Fill in the missing ${capitalize(hiddenLang)} example</div>
    <div class="quiz-langs">${columnsHTML}</div>
    <div id="quiz-feedback-area"></div>
  `;

  const submitBtn = document.getElementById('quiz-submit');
  const input = document.getElementById('quiz-answer-input');
  submitBtn.addEventListener('click', () => checkQuizAnswer());
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkQuizAnswer();
  });
  input.focus();
}

function checkQuizAnswer() {
  const input = document.getElementById('quiz-answer-input');
  const feedbackArea = document.getElementById('quiz-feedback-area');
  if (!input || !feedbackArea) return;

  const userAnswer = input.value.trim();
  if (!userAnswer) return;

  quizTotal++;
  const normalize = s => s.toLowerCase().replace(/[.,!?;:'"]/g, '').replace(/\s+/g, ' ').trim();
  const isCorrect = normalize(userAnswer) === normalize(currentQuizAnswer);
  if (isCorrect) quizScore++;

  document.getElementById('quiz-score-value').textContent = quizScore;
  document.getElementById('quiz-total-value').textContent = quizTotal;

  input.disabled = true;
  document.getElementById('quiz-submit').disabled = true;

  feedbackArea.innerHTML = `
    <div class="quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}">
      ${isCorrect ? '✅ Correct!' : '❌ Not quite!'}
      ${!isCorrect ? `<div class="quiz-answer-reveal">Answer: ${currentQuizAnswer}</div>` : ''}
    </div>
  `;
}

// ============================
// HELPERS
// ============================
function langFlag(lang) {
  const flags = { french: '🇫🇷', spanish: '🇪🇸', italian: '🇮🇹' };
  return flags[lang] || '';
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function categoryIcon(cat) {
  const icons = { verb: '🔤', adjective: '🎨', tense: '⏱️', noun: '📦', phrase: '💬' };
  return icons[cat] || '📝';
}

function langCode(lang) {
  const codes = { french: 'fr-FR', spanish: 'es-ES', italian: 'it-IT' };
  return codes[lang] || 'en-US';
}

// Make speak() global so inline onclick works
window.speak = function (text, langCode) {
  console.log(`[TTS] Speaking attempt: "${text}" in ${langCode}`);
  if (!('speechSynthesis' in window)) {
    console.error('[TTS] Speech Synthesis not supported.');
    return;
  }

  // Explicitly resume in case it was paused by browser policy
  if (speechSynthesis.paused) {
    speechSynthesis.resume();
  }

  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langCode;
    u.rate = 0.9;
    u.volume = 1.0;

    // Try to find a local voice if possible
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(langCode.substring(0, 2)) && v.localService);
    if (voice) u.voice = voice;

    u.onerror = (e) => console.error('[TTS] Error event:', e);
    u.onstart = () => console.log('[TTS] Audio started playing.');
    u.onend = () => console.log('[TTS] Audio finished.');

    speechSynthesis.speak(u);
  } catch (err) {
    console.error('[TTS] Exception:', err);
  }
};

// Handle mobile/safari "user gesture" requirements
window.initAudio = function () {
  console.log('[TTS] Manual initialization triggered.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance("Audio enabled");
  u.lang = "en-US";
  u.volume = 0.1;
  speechSynthesis.speak(u);

  const btn = document.getElementById('audio-init-btn');
  if (btn) {
    btn.innerHTML = "Audio Enabled ✅";
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";
    setTimeout(() => btn.remove(), 2000);
  }
};

if ('speechSynthesis' in window) {
  speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    const count = speechSynthesis.getVoices().length;
    console.log(`[TTS] ${count} voices available.`);
  };
}

// ============================
// BOOT
// ============================
init();
