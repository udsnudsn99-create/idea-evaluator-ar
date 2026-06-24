/* ============================================
   مقيّم الأفكار — Scoring Engine & UI Logic
   ============================================ */

// ─── Arabic Keyword Dictionaries ───────────────────────────
const CRITERIA = [
  {
    id: 'originality',
    label: 'الأصالة',
    icon: '💡',
    keywords: [
      'جديد', 'مبتكر', 'فريد', 'إبداع', 'ابتكار', 'اختراع',
      'غير مسبوق', 'حصري', 'مختلف', 'تميز', 'أول', 'رائد',
      'ثوري', 'نوعي', 'إبداعي', 'خلاق', 'متميز', 'نادر',
      'حديث', 'عصري', 'متطور', 'ذكي', 'ذكاء اصطناعي'
    ],
    tips: {
      low: 'حاول إضافة عنصر فريد يميّز فكرتك عن الحلول الموجودة في السوق.',
      mid: 'فكرتك تحمل بعض التميّز. فكّر كيف تجعلها أكثر ابتكاراً.',
      high: 'فكرة أصيلة ومبتكرة! حافظ على هذا التفرّد عند التنفيذ.'
    }
  },
  {
    id: 'market',
    label: 'حاجة السوق',
    icon: '📊',
    keywords: [
      'سوق', 'عملاء', 'طلب', 'حاجة', 'مشكلة', 'حل',
      'مستخدمين', 'جمهور', 'منافسة', 'فجوة', 'احتياج',
      'شريحة', 'فئة', 'مستهلك', 'زبائن', 'تسويق', 'بحث',
      'استطلاع', 'ناس', 'مجتمع', 'خدمة', 'منتج', 'تطبيق',
      'موقع', 'منصة', 'يعاني', 'يحتاج', 'يبحث'
    ],
    tips: {
      low: 'وضّح المشكلة التي تحلها فكرتك ومن هم المستفيدون منها.',
      mid: 'هناك إشارات لحاجة سوقية. حدّد شريحتك المستهدفة بدقة أكبر.',
      high: 'فكرتك تستهدف حاجة واضحة في السوق. هذا أساس قوي!'
    }
  },
  {
    id: 'feasibility',
    label: 'الجدوى',
    icon: '⚙️',
    keywords: [
      'تنفيذ', 'ممكن', 'موارد', 'فريق', 'تقنية', 'خبرة',
      'تكلفة', 'ميزانية', 'خطة', 'مرحلة', 'تطوير', 'بناء',
      'برمجة', 'تصميم', 'أدوات', 'بسيط', 'سهل', 'واقعي',
      'عملي', 'تجربة', 'نموذج', 'MVP', 'إطلاق', 'بداية',
      'متاح', 'جاهز', 'مجاني', 'مفتوح المصدر'
    ],
    tips: {
      low: 'اشرح كيف يمكن تنفيذ الفكرة عملياً وما الموارد المطلوبة.',
      mid: 'الفكرة قابلة للتنفيذ جزئياً. ضع خطة مراحل واضحة.',
      high: 'خطة تنفيذ واقعية! ابدأ بنموذج أولي بسيط.'
    }
  },
  {
    id: 'scalability',
    label: 'قابلية التوسع',
    icon: '🚀',
    keywords: [
      'توسع', 'نمو', 'انتشار', 'دولي', 'عالمي', 'فروع',
      'شراكة', 'منصة', 'تطبيق', 'أتمتة', 'رقمي', 'أونلاين',
      'إنترنت', 'مدن', 'دول', 'تكرار', 'نسخ', 'توكيل',
      'امتياز', 'فرنشايز', 'شبكة', 'ملايين', 'آلاف',
      'تكبير', 'تطوير', 'مستقبل', 'رؤية'
    ],
    tips: {
      low: 'فكّر كيف يمكن توسيع فكرتك لتشمل أسواقاً وشرائح أكبر.',
      mid: 'هناك إمكانية للتوسع. خطط للمرحلة القادمة من النمو.',
      high: 'فكرة قابلة للتوسع بامتياز! ضع خارطة طريق للنمو.'
    }
  },
  {
    id: 'profitability',
    label: 'الربحية',
    icon: '💰',
    keywords: [
      'ربح', 'إيرادات', 'دخل', 'اشتراك', 'بيع', 'تسعير',
      'هامش', 'عائد', 'استثمار', 'تمويل', 'مال', 'أرباح',
      'مدفوع', 'مجاني', 'فريميوم', 'إعلانات', 'عمولة',
      'رسوم', 'باقات', 'خطط', 'تسييل', 'مصدر دخل',
      'نموذج ربحي', 'عوائد', 'أموال', 'ريال', 'دولار'
    ],
    tips: {
      low: 'حدّد كيف ستحقق الفكرة إيرادات. ما نموذج الربح؟',
      mid: 'هناك إمكانية ربحية. طوّر نموذج تسعير واضح.',
      high: 'نموذج ربحي واعد! تأكد من حساب التكاليف بدقة.'
    }
  }
];

// ─── DOM Elements ──────────────────────────────────────────
const ideaInput    = document.getElementById('ideaInput');
const charCount    = document.getElementById('charCount');
const evaluateBtn  = document.getElementById('evaluateBtn');
const resultsSection = document.getElementById('resultsSection');
const scoresGrid   = document.getElementById('scoresGrid');
const overallValue = document.getElementById('overallValue');
const overallVerdict = document.getElementById('overallVerdict');
const tipsList     = document.getElementById('tipsList');
const historySection = document.getElementById('historySection');
const historyList  = document.getElementById('historyList');
const clearBtn     = document.getElementById('clearHistory');

// ─── Character Counter ─────────────────────────────────────
ideaInput.addEventListener('input', () => {
  charCount.textContent = `${ideaInput.value.length} / 2000`;
});

// ─── Scoring Engine ────────────────────────────────────────

/**
 * Analyzes the input text and returns a score (0-100) for each criterion.
 */
function evaluateIdea(text) {
  const cleaned = text.trim();
  if (!cleaned) return null;

  const words = cleaned.split(/\s+/);
  const wordCount = words.length;

  // base score from text length (longer = more thought-out)
  function lengthScore() {
    if (wordCount < 5)  return 10;
    if (wordCount < 15) return 25;
    if (wordCount < 30) return 40;
    if (wordCount < 60) return 55;
    if (wordCount < 100) return 65;
    return 75;
  }

  // keyword match score for a criterion
  function keywordScore(keywords) {
    let matches = 0;
    const lowerText = cleaned;
    for (const kw of keywords) {
      if (lowerText.includes(kw)) {
        matches++;
      }
    }
    // cap contribution at ~35 points
    return Math.min(35, matches * 9);
  }

  // diversity bonus: how many different criteria keywords appear
  function diversityBonus() {
    let criteriaHit = 0;
    for (const c of CRITERIA) {
      for (const kw of c.keywords) {
        if (cleaned.includes(kw)) {
          criteriaHit++;
          break;
        }
      }
    }
    return criteriaHit * 3;
  }

  // small random variance (±5) for natural feel
  function variance() {
    return Math.floor(Math.random() * 11) - 5;
  }

  const baseLenScore = lengthScore();
  const divBonus = diversityBonus();
  const scores = {};

  for (const criterion of CRITERIA) {
    const kwScore = keywordScore(criterion.keywords);
    let raw = baseLenScore + kwScore + divBonus + variance();
    scores[criterion.id] = Math.max(5, Math.min(100, raw));
  }

  return scores;
}

/**
 * Returns a color class based on score value.
 */
function getScoreLevel(score) {
  if (score >= 70) return 'high';
  if (score >= 40) return 'mid';
  return 'low';
}

/**
 * Returns a verdict string and color class for the overall score.
 */
function getVerdict(score) {
  if (score >= 85) return { text: '🌟 فكرة استثنائية! انطلق بثقة', level: 'high' };
  if (score >= 70) return { text: '✅ فكرة قوية وواعدة', level: 'high' };
  if (score >= 55) return { text: '👍 فكرة جيدة تحتاج تطويراً', level: 'mid' };
  if (score >= 40) return { text: '🔧 فكرة بحاجة لمزيد من العمل', level: 'mid' };
  return { text: '💭 فكرة أولية، طوّرها أكثر', level: 'low' };
}

// ─── UI Rendering ──────────────────────────────────────────

/**
 * Animates a number counting up from 0 to target.
 */
function animateNumber(element, target, duration = 1200) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/**
 * Animates an SVG ring's stroke-dashoffset.
 */
function animateRing(circle, score) {
  const circumference = 2 * Math.PI * 50; // r = 50
  const offset = circumference - (score / 100) * circumference;
  // force reflow
  circle.style.strokeDashoffset = circumference;
  requestAnimationFrame(() => {
    circle.style.strokeDashoffset = offset;
  });
}

/**
 * Builds the score cards grid.
 */
function renderScores(scores) {
  scoresGrid.innerHTML = '';

  for (const criterion of CRITERIA) {
    const score = scores[criterion.id];
    const level = getScoreLevel(score);

    const card = document.createElement('div');
    card.className = 'score-card';
    card.innerHTML = `
      <div class="ring-container">
        <svg viewBox="0 0 110 110">
          <circle class="ring-bg" cx="55" cy="55" r="50"/>
          <circle class="ring-progress stroke-${level}" cx="55" cy="55" r="50"/>
        </svg>
        <div class="ring-value score-${level}">0</div>
      </div>
      <div class="score-card__label">${criterion.icon} ${criterion.label}</div>
    `;
    scoresGrid.appendChild(card);

    // animate after a tiny delay
    setTimeout(() => {
      const ring = card.querySelector('.ring-progress');
      const numEl = card.querySelector('.ring-value');
      animateRing(ring, score);
      animateNumber(numEl, score);
    }, 100);
  }
}

/**
 * Renders the overall score section.
 */
function renderOverall(scores) {
  const values = Object.values(scores);
  const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  const verdict = getVerdict(avg);

  overallValue.className = 'overall-section__score score-' + verdict.level;
  overallVerdict.className = 'overall-section__verdict score-' + verdict.level;
  overallVerdict.textContent = verdict.text;

  animateNumber(overallValue.querySelector('.score-num'), avg);

  return avg;
}

/**
 * Renders tips based on scores.
 */
function renderTips(scores) {
  tipsList.innerHTML = '';

  for (const criterion of CRITERIA) {
    const score = scores[criterion.id];
    const level = getScoreLevel(score);
    const tipText = criterion.tips[level];

    const li = document.createElement('li');
    li.className = 'tip-item';
    li.innerHTML = `
      <span class="tip-item__icon">${criterion.icon}</span>
      <span>${tipText}</span>
    `;
    tipsList.appendChild(li);
  }
}

// ─── History (localStorage) ────────────────────────────────
const HISTORY_KEY = 'idea_evaluator_history';
const MAX_HISTORY = 10;

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToHistory(text, overallScore) {
  const history = getHistory();
  history.unshift({
    text: text.substring(0, 100),
    score: overallScore,
    date: new Date().toLocaleDateString('ar-SA', { calendar: 'gregory' })
  });
  if (history.length > MAX_HISTORY) history.pop();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function renderHistory() {
  const history = getHistory();
  if (history.length === 0) {
    historySection.classList.remove('visible');
    return;
  }

  historySection.classList.add('visible');
  historyList.innerHTML = '';

  for (const item of history) {
    const level = getScoreLevel(item.score);
    const div = document.createElement('div');
    div.className = 'history-item';

    const textSpan = document.createElement('span');
    textSpan.className = 'history-item__text';
    textSpan.textContent = item.text;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'history-item__date';
    dateSpan.textContent = item.date;

    const scoreSpan = document.createElement('span');
    scoreSpan.className = `history-item__score bg-score-${level}`;
    scoreSpan.textContent = item.score;

    div.appendChild(textSpan);
    div.appendChild(dateSpan);
    div.appendChild(scoreSpan);

    historyList.appendChild(div);
  }
}

clearBtn.addEventListener('click', () => {
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
});

// ─── Main Flow ─────────────────────────────────────────────
evaluateBtn.addEventListener('click', () => {
  const text = ideaInput.value.trim();
  if (!text) {
    ideaInput.focus();
    return;
  }

  // loading state
  const btnText = evaluateBtn.querySelector('.btn-text');
  const originalText = btnText ? btnText.textContent : 'قيّم فكرتي';
  if (btnText) {
    btnText.textContent = 'جاري التقييم...';
  }
  evaluateBtn.classList.add('loading');
  evaluateBtn.disabled = true;

  // simulate brief thinking time
  setTimeout(() => {
    const scores = evaluateIdea(text);

    // show results
    resultsSection.classList.add('visible');
    renderScores(scores);
    const overall = renderOverall(scores);
    renderTips(scores);

    // save history
    saveToHistory(text, overall);
    renderHistory();

    // scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // reset button
    if (btnText) {
      btnText.textContent = originalText;
    }
    evaluateBtn.classList.remove('loading');
    evaluateBtn.disabled = false;
  }, 1200);
});

// allow Ctrl+Enter to submit
ideaInput.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    evaluateBtn.click();
  }
});

// ─── Init ──────────────────────────────────────────────────
renderHistory();

// Dynamic copyright year initialization (localized to Arabic digits)
const copyrightYear = document.getElementById('copyrightYear');
if (copyrightYear) {
  const yearStr = new Date().getFullYear().toLocaleString('ar-EG', { useGrouping: false });
  copyrightYear.textContent = yearStr;
}
