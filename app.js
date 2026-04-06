/* ══════════════════════════════════════════
   Lex Magica — app.js
   Dark Harry Potter Legal Simplifier
   With Full Tamil Language Mode
══════════════════════════════════════════ */

// ── LANGUAGE STATE ────────────────────────
let currentLang = 'en';

// All UI text in both languages

const TEXT = {
  en: {
    title:           'Lex Magica',
    sectionUpload:   '📜 Submit Your Parchment',
    parchmentTitle:  'Present Your Document',
    parchmentDesc:   'Surrender your legal parchment to the enchanted archive.<br>The ancient magic shall decode its hidden meaning.',
    btnChoose:       '🪄 Choose Parchment',
    btnSample:       '✨ Cast the Sample Spell',
    btnOr:           'or',
    parchmentNote:   'Upload <code>final_analysis.json</code> or a PDF legal document',
    loaderTitle:     'Casting Simplification Charm...',
    loaderSub:       'The ancient scrolls are being decoded...',
    sectionSummary:  '⚗️ Arcane Assessment',
    totalScrolls:    'Total Scrolls',
    allClauses:      'All Clauses',
    highRisk:        'High Risk',
    darkMagic:       'Dark Magic Detected',
    medRisk:         'Medium Risk',
    greyMagic:       'Grey Magic Detected',
    lowRisk:         'Low Risk',
    lightMagic:      'Light Magic Detected',
    filterLabel:     '🔍 Filter by Dark Arts:',
    filterAll:       '📜 All Scrolls',
    filterHigh:      '💀 Dark Magic',
    filterMed:       '⚠️ Grey Magic',
    filterLow:       '🌿 Light Magic',
    eyebrow:         'Hogwarts · Department of Magical Jurisprudence',
    subtitle:        'The Forbidden Archive of Legal Illumination',
    quote:           '"Alohomora — that which is sealed shall be unsealed."',
    footerMain:      'Lex Magica · Hogwarts Department of Magical Jurisprudence · Est. 993 A.D.',
    footerSub:       'Neither the Ministry of Magic nor Gringotts Bank are responsible for legal outcomes.',
    scrollLabel:     'Scroll the',
    originalLabel:   '📜 Original Parchment',
    simplifiedLabel: '✨ Decoded by Magic',
    riskLabel:       '⚠ Dark Clauses Detected',
    noMatch:         'No scrolls match this enchantment...',
    uploadError:     'Please upload a PDF or JSON file!',
    jsonError:       '⚠️ Could not read JSON file!',
    backendError:    '⚠️ Backend Error: ',
    backendNote:     '\n\nMake sure backend is running!\nRun: python -m uvicorn main:app --reload inside the backend/ folder',
  },
  ta: {
    title:           'லெக்ஸ் மாஜிக்கா',
    sectionUpload:   '📜 உங்கள் ஆவணத்தை சமர்ப்பிக்கவும்',
    parchmentTitle:  'உங்கள் ஆவணத்தை முன்வையுங்கள்',
    parchmentDesc:   'உங்கள் சட்ட ஆவணத்தை மந்திர காப்பகத்தில் சமர்ப்பிக்கவும்.<br>பழங்கால மாயம் அதன் மறைந்த பொருளை வெளிப்படுத்தும்.',
    btnChoose:       '🪄 ஆவணம் தேர்வு செய்க',
    btnSample:       '✨ மாதிரி மந்திரம் செய்க',
    btnOr:           'அல்லது',
    parchmentNote:   '<code>final_analysis.json</code> அல்லது PDF சட்ட ஆவணத்தை பதிவேற்றவும்',
    loaderTitle:     'எளிமையாக்கல் மந்திரம் செய்கிறது...',
    loaderSub:       'பழங்கால சுருட்டுகள் புரிவிக்கப்படுகின்றன...',
    sectionSummary:  '⚗️ மாய மதிப்பீடு',
    totalScrolls:    'மொத்த சுருட்டுகள்',
    allClauses:      'அனைத்து விதிகள்',
    highRisk:        'அதிக ஆபத்து',
    darkMagic:       'கரும் மாயம் கண்டறியப்பட்டது',
    medRisk:         'நடுத்தர ஆபத்து',
    greyMagic:       'சாம்பல் மாயம் கண்டறியப்பட்டது',
    lowRisk:         'குறைந்த ஆபத்து',
    lightMagic:      'ஒளி மாயம் கண்டறியப்பட்டது',
    filterLabel:     '🔍 கரும் கலைகளால் வடிகட்டவும்:',
    filterAll:       '📜 அனைத்தும்',
    filterHigh:      '💀 கரும் மாயம்',
    filterMed:       '⚠️ சாம்பல் மாயம்',
    filterLow:       '🌿 ஒளி மாயம்',
    eyebrow:         'ஹாக்வார்ட்ஸ் · மாயச் சட்ட துறை',
    subtitle:        'சட்ட விளக்கத்தின் தடைசெய்யப்பட்ட காப்பகம்',
    quote:           '"அலோஹோமோரா — மூடப்பட்டது திறக்கப்படும்."',
    footerMain:      'லெக்ஸ் மாஜிக்கா · ஹாக்வார்ட்ஸ் மாயச் சட்ட துறை · நிறுவப்பட்டது 993 கி.பி.',
    footerSub:       'மாய அமைச்சகமோ கிரிங்காட்ஸ் வங்கியோ சட்ட முடிவுகளுக்கு பொறுப்பல்ல.',
    scrollLabel:     'சுருட்டு',
    originalLabel:   '📜 அசல் ஆவணம்',
    simplifiedLabel: '✨ மாயத்தால் புரிவிக்கப்பட்டது',
    riskLabel:       '⚠ கரும் விதிகள் கண்டறியப்பட்டன',
    noMatch:         'இந்த மந்திரத்திற்கு பொருந்தும் சுருட்டுகள் இல்லை...',
    uploadError:     'தயவுசெய்து PDF அல்லது JSON கோப்பை பதிவேற்றவும்!',
    jsonError:       '⚠️ JSON கோப்பை படிக்க முடியவில்லை!',
    backendError:    '⚠️ பின்னணி பிழை: ',
    backendNote:     '\n\nபின்னணி சேவையகம் இயங்குகிறதா என்று சரிபார்க்கவும்!',
    // Add these two fields to EVERY item in SAMPLE_DATA:
    simplified_ta: "நிறுவனம் ஒப்பந்தப்படி மென்பொருள் சேவைகளை வழங்கும். அவர்கள் எந்த நேரத்திலும் சேவைகளை மாற்றலாம் அல்லது நிறுத்தலாம்.",
    original_ta:   "நிறுவனம் வாடிக்கையாளருக்கு எழுத்துப்பூர்வமாக ஒப்புக்கொண்டபடி மென்பொருள் மேம்பாட்டு சேவைகளை வழங்கும்.",
    // Tamil clause type translations
    clauseTypes: {
      'Services':             'சேவைகள்',
      'Payment':              'கட்டணம்',
      'Confidentiality':      'இரகசியத்தன்மை',
      'Termination':          'நிறுத்தம்',
      'Liability':            'பொறுப்பு',
      'Intellectual Property':'அறிவுசார் சொத்து',
      'Governing Law':        'நிர்வாக சட்டம்',
      'Force Majeure':        'அசாதாரண சூழல்',
      'Indemnification':      'இழப்பீடு',
      'General':              'பொதுவான',
    },
    // Tamil risk levels
    riskLevels: {
      '🔴 HIGH RISK':        '🔴 அதிக ஆபத்து',
      '🟡 MEDIUM RISK':      '🟡 நடுத்தர ஆபத்து',
      '🟢 LOW RISK':         '🟢 குறைந்த ஆபத்து',
      '⚪ NO RISK DETECTED': '⚪ ஆபத்து இல்லை',
    },
    aiLabels: {
      'favors the company':   'நிறுவனத்திற்கு சாதகம்',
      'standard clause':      'நிலையான விதி',
      'fair to both parties': 'இருதரப்பிற்கும் நியாயம்',
      'potentially harmful':  'தீங்கு விளைவிக்கக்கூடியது',
    }
  }
};

// ── LANGUAGE TOGGLE ───────────────────────
function toggleLanguage() {
  const html    = document.documentElement;
  const overlay = getOrCreateOverlay();

  // Flash overlay
  overlay.classList.add('active');

  setTimeout(() => {
    currentLang = currentLang === 'en' ? 'ta' : 'en';
    html.setAttribute('data-lang', currentLang);
    applyLanguage(currentLang);

    // Re-render results if data exists
    if (allClauses.length > 0) renderClauses(allClauses);

    overlay.classList.remove('active');
  }, 280);
}

function getOrCreateOverlay() {
  let overlay = document.querySelector('.lang-transition-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'lang-transition-overlay';
    document.body.appendChild(overlay);
  }
  return overlay;
}

function applyLanguage(lang) {
  const t = TEXT[lang];
  const set = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = val;
  };

  // Header
  set('.header-eyebrow',  t.eyebrow);
  set('.site-subtitle',   t.subtitle);
  set('.header-quote em', t.quote);

  // Upload section
  set('.section-title-wrap .section-title', t.sectionUpload);
  set('.parchment-title',  t.parchmentTitle);
  set('.parchment-desc',   t.parchmentDesc);
  set('.btn-primary span', t.btnChoose);
  set('.div-text',         t.btnOr);
  set('.btn-secondary span', t.btnSample);
  set('.parchment-note',   t.parchmentNote);

  // Loader
  set('.loader-title', t.loaderTitle);
  set('.loader-sub',   t.loaderSub);

  // Summary section
  document.querySelectorAll('.section-title').forEach((el, i) => {
    if (i === 1) el.innerHTML = t.sectionSummary;
  });

  const summaryNames = [t.totalScrolls, t.highRisk, t.medRisk, t.lowRisk];
  const summaryHouses = [t.allClauses, t.darkMagic, t.greyMagic, t.lightMagic];

  document.querySelectorAll('.card-name').forEach((el, i) => {
    if (summaryNames[i]) el.textContent = summaryNames[i];
  });
  document.querySelectorAll('.card-house').forEach((el, i) => {
    if (summaryHouses[i]) el.textContent = summaryHouses[i];
  });

  // Filter
  set('.filter-label', t.filterLabel);

  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterLabels = [t.filterAll, t.filterHigh, t.filterMed, t.filterLow];
  filterBtns.forEach((btn, i) => {
    if (filterLabels[i]) btn.textContent = filterLabels[i];
  });

  // Footer
  set('.footer-text', t.footerMain);
  set('.footer-sub',  t.footerSub);

  // Page title
  document.title = lang === 'ta'
    ? 'லெக்ஸ் மாஜிக்கா — AI சட்ட எளிமையாக்கி'
    : 'Lex Magica — AI Legal Simplifier';
}

// ── CURSOR ────────────────────────────────
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
  if (Math.random() > 0.65) spawnSparkle(mouseX, mouseY);
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

function spawnSparkle(x, y) {
  const s   = document.createElement('div');
  const dx  = (Math.random() - 0.5) * 40;
  const dy  = -(Math.random() * 30 + 10);
  const sz  = Math.random() * 4 + 2;
  const gold = Math.random() > 0.4;
  const color = currentLang === 'ta'
    ? (gold ? '#ff9500' : '#cc4400')
    : (gold ? '#f2d06b' : '#ff4444');
  const id = 'spk' + Date.now() + Math.random().toString(36).slice(2);
  const style = document.createElement('style');
  style.textContent = `@keyframes ${id}{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(0)}}`;
  document.head.appendChild(style);
  s.style.cssText = `position:fixed;pointer-events:none;z-index:9990;left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;background:${color};border-radius:50%;box-shadow:0 0 ${sz*2}px ${color};transform:translate(-50%,-50%);animation:${id} 0.7s ease forwards;`;
  document.body.appendChild(s);
  setTimeout(() => { s.remove(); style.remove(); }, 700);
}

// ── PARTICLES ─────────────────────────────
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

const pts = Array.from({ length: 120 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.6 + 0.2,
  speed: Math.random() * 0.35 + 0.05,
  drift: (Math.random() - 0.5) * 0.25,
  alpha: Math.random(),
  dAlpha: (Math.random() - 0.5) * 0.015,
  type: Math.random(),
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pts.forEach(p => {
    p.y -= p.speed; p.x += p.drift; p.alpha += p.dAlpha;
    if (p.alpha <= 0 || p.alpha >= 1) p.dAlpha *= -1;
    if (p.y < -4)               p.y = canvas.height + 4;
    if (p.x < -4)               p.x = canvas.width  + 4;
    if (p.x > canvas.width + 4) p.x = -4;

    let color;
    if (currentLang === 'ta') {
      if (p.type < 0.5)      color = `rgba(255,255,255,${p.alpha * 0.4})`;
      else if (p.type < 0.8) color = `rgba(255,149,0,${p.alpha * 0.7})`;
      else                   color = `rgba(220,80,0,${p.alpha * 0.5})`;
    } else {
      if (p.type < 0.5)      color = `rgba(255,255,255,${p.alpha * 0.55})`;
      else if (p.type < 0.8) color = `rgba(200,168,75,${p.alpha * 0.7})`;
      else                   color = `rgba(200,50,30,${p.alpha * 0.45})`;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ── DATA ─────────────────────────────────
let allClauses = [];

const SAMPLE_DATA = [
  { clause_number:1, clause_type:"Services",
    original:"Company shall provide Client with software development services as mutually agreed upon in writing. Company reserves the right to modify, suspend, or discontinue any aspect of the services at its sole discretion without prior notice or liability to Client.",
    simplified:"The company will provide software services as agreed. They can change or stop services at any time without warning or penalty.",
    risk_level:"🔴 HIGH RISK",
    risk_details:{"🔴 HIGH RISK":["sole discretion","without prior notice","without liability"]},
    ai_label:"favors the company", ai_confidence:91.2 },
  { clause_number:2, clause_type:"Payment",
    original:"Client shall remit payment in full within thirty (30) days of invoice date. In the event of non-payment, Company reserves the right to charge interest at a rate of 1.5% per month on outstanding balances.",
    simplified:"Pay the full amount within 30 days. If you miss this, 1.5% monthly interest is added to what you owe.",
    risk_level:"🟡 MEDIUM RISK",
    risk_details:{"🟡 MEDIUM RISK":["reserves the right"]},
    ai_label:"standard clause", ai_confidence:74.5 },
  { clause_number:3, clause_type:"Confidentiality",
    original:"Each party agrees to hold in strict confidence all Confidential Information received from the other party and shall not disclose such information to any third party without prior written consent.",
    simplified:"Both sides must keep each other's private information secret and cannot share it without written permission.",
    risk_level:"🟢 LOW RISK",
    risk_details:{"🟢 LOW RISK":["written consent"]},
    ai_label:"fair to both parties", ai_confidence:88.0 },
  { clause_number:4, clause_type:"Termination",
    original:"Either party may terminate this Agreement upon thirty (30) days written notice. Upon termination, Client shall immediately cease use of all Company materials and return or destroy all confidential information.",
    simplified:"Either side can end this contract with 30 days notice. Once ended, stop using company materials and destroy all private info.",
    risk_level:"🟢 LOW RISK",
    risk_details:{"🟢 LOW RISK":["mutual agreement"]},
    ai_label:"fair to both parties", ai_confidence:82.3 },
  { clause_number:5, clause_type:"Liability",
    original:"In no event shall Company be liable for any indirect, incidental, special, or consequential damages arising out of or related to this Agreement, even if advised of the possibility of such damages.",
    simplified:"The company takes zero responsibility for any losses or damages — even if they were warned it could happen.",
    risk_level:"🔴 HIGH RISK",
    risk_details:{"🔴 HIGH RISK":["no event shall","without liability"]},
    ai_label:"favors the company", ai_confidence:94.7 },
];

// ── SAMPLE LOAD ───────────────────────────
function loadSampleData() {
  showLoader();
  setTimeout(() => {
    allClauses = SAMPLE_DATA;
    hideLoader();
    renderApp(SAMPLE_DATA);
  }, 2400);
}

// ── FILE UPLOAD ───────────────────────────
document.getElementById('fileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const t = TEXT[currentLang];

  if (file.name.endsWith('.json')) {
    showLoader();
    try {
      const data = JSON.parse(await file.text());
      allClauses = data;
      setTimeout(() => { hideLoader(); renderApp(data); }, 1800);
    } catch {
      hideLoader();
      alert(t.jsonError);
    }
    return;
  }

  if (file.name.endsWith('.pdf')) {
    showLoader();
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('http://127.0.0.1:8000/analyze', { method:'POST', body:form });
      if (!res.ok) { const e = await res.json(); throw new Error(e.detail || 'Server error'); }
      const data = await res.json();
      allClauses = data;
      hideLoader();
      renderApp(data);
    } catch (err) {
      hideLoader();
      alert(t.backendError + err.message + t.backendNote);
    }
    return;
  }

  alert(t.uploadError);
});

// ── LOADER ────────────────────────────────
function showLoader() {
  document.getElementById('spellLoader').style.display = 'block';
  document.getElementById('uploadScroll').style.opacity = '0.25';
  document.getElementById('uploadScroll').style.pointerEvents = 'none';
}

function hideLoader() {
  document.getElementById('spellLoader').style.display = 'none';
  document.getElementById('uploadScroll').style.opacity = '1';
  document.getElementById('uploadScroll').style.pointerEvents = 'all';
}

// ── RENDER APP ────────────────────────────
function renderApp(data) {
  renderSummary(data);
  renderClauses(data);
  const summary = document.getElementById('summarySection');
  const filter  = document.getElementById('filterBar');
  summary.style.display = 'block';
  filter.style.display  = 'block';
  summary.style.opacity = '0';
  filter.style.opacity  = '0';
  requestAnimationFrame(() => {
    summary.style.transition = 'opacity 0.8s ease';
    filter.style.transition  = 'opacity 0.8s ease 0.4s';
    summary.style.opacity    = '1';
    filter.style.opacity     = '1';
  });
  setTimeout(() => summary.scrollIntoView({ behavior:'smooth' }), 400);
}

// ── SUMMARY ───────────────────────────────
function renderSummary(data) {
  animCount('totalCount', data.length);
  animCount('highCount',  data.filter(d => d.risk_level.includes('HIGH')).length);
  animCount('medCount',   data.filter(d => d.risk_level.includes('MEDIUM')).length);
  animCount('lowCount',   data.filter(d => d.risk_level.includes('LOW')).length);
}

function animCount(id, target) {
  const el = document.getElementById(id);
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 25));
  const timer = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n;
    if (n >= target) clearInterval(timer);
  }, 55);
}

// ── RENDER CLAUSES ────────────────────────
function renderClauses(data) {
  const container = document.getElementById('resultsSection');
  const t = TEXT[currentLang];
  container.innerHTML = '';

  if (!data.length) {
    container.innerHTML = `<div style="text-align:center;padding:80px 20px;
      font-family:'Meera Inimai',serif;font-style:italic;color:#7a5c1e;font-size:1.1rem;opacity:0.7;">
      ${t.noMatch}</div>`;
    return;
  }

  data.forEach((item, idx) => {
    const rc = riskClass(item.risk_level);

    // Translate if Tamil mode
    const clauseType  = currentLang === 'ta'
      ? (TEXT.ta.clauseTypes[item.clause_type] || item.clause_type)
      : item.clause_type;

    const riskDisplay = currentLang === 'ta'
      ? (TEXT.ta.riskLevels[item.risk_level] || item.risk_level)
      : item.risk_level;

    const aiLabel = currentLang === 'ta'
      ? (TEXT.ta.aiLabels[item.ai_label] || item.ai_label)
      : item.ai_label;

    const scrollTitle = currentLang === 'ta'
      ? `📜 ${t.scrollLabel} ${item.clause_number} — ${clauseType}`
      : `📜 ${t.scrollLabel} ${ordinal(item.clause_number)} — ${clauseType}`;

    // Risk phrases block
    let riskHTML = '';
    if (item.risk_details && Object.keys(item.risk_details).length) {
      const phrases = Object.values(item.risk_details).flat().join(' · ');
      riskHTML = `<div class="risk-phrases"><strong>${t.riskLabel}</strong>${phrases}</div>`;
    }

    const card = document.createElement('div');
    card.className = `clause-card ${rc}`;
    card.style.animationDelay = `${idx * 0.11}s`;
    card.innerHTML = `
      <div class="shimmer-line"></div>
      <div class="clause-header">
      <div class="badges">
  <span class="badge badge-type">${clauseType}</span>
  <span class="badge badge-${rc}">${riskDisplay}</span>
  <span class="badge badge-ai">🔮 ${aiLabel} · ${item.ai_confidence}%</span>
</div>

<!-- 🔊 SPEAK BUTTON -->
<button class="speak-btn"
  onclick="speakAI(
    currentLang === 'ta' ? item.simplified_ta : item.simplified
  )">
  🔊 AI Speak
</button>
        <span class="clause-title">${scrollTitle}</span>
        <div class="badges">
          <span class="badge badge-type">${clauseType}</span>
          <span class="badge badge-${rc}">${riskDisplay}</span>
          <span class="badge badge-ai">🔮 ${aiLabel} · ${item.ai_confidence}%</span>
        </div>
      </div>
      <div class="comparison">

  <!-- ORIGINAL TEXT -->
  <div class="text-box original">
    <span class="text-box-label">${t.originalLabel}</span>
    <p>
      ${currentLang === 'ta' && item.original_ta 
        ? item.original_ta.substring(0, 280) 
        : item.original.substring(0, 280)}
      ${(currentLang === 'ta' ? item.original_ta : item.original).length > 280 ? '…' : ''}
    </p>
  </div>

  <!-- SIMPLIFIED TEXT -->
  <div class="text-box simplified">
    <span class="text-box-label">${t.simplifiedLabel}</span>
    <p>
      ${currentLang === 'ta' && item.simplified_ta 
        ? item.simplified_ta 
        : item.simplified}
    </p>
  </div>

</div>${riskHTML}`;
    container.appendChild(card);
  });
}

// ── FILTER ────────────────────────────────
function filterClauses(level, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = level === 'all'
    ? allClauses
    : allClauses.filter(d => d.risk_level.includes(level));
  renderClauses(filtered);
}

// ── HELPERS ───────────────────────────────
function riskClass(risk) {
  if (risk.includes('HIGH'))   return 'high';
  if (risk.includes('MEDIUM')) return 'medium';
  if (risk.includes('LOW'))    return 'low';
  return 'none';
}

function ordinal(n) {
  const s = ['th','st','nd','rd'], v = n % 100;
  return n + (s[(v-20)%10] || s[v] || s[0]);
}

// 🔊 TEXT TO SPEECH (Tamil + English)
async function speakAI(text) {
  try {
    console.log("Speaking:", text);

    const res = await fetch("http://127.0.0.1:8000/speak", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: text,
        lang: currentLang === 'ta' ? 'ta' : 'en'
      }),
    });

    if (!res.ok) throw new Error("TTS failed");

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    // 🔥 FIX: create audio element properly
    const audio = document.createElement("audio");
    audio.src = url;
    audio.controls = true;   // 👈 shows player (VERY IMPORTANT for debug)
    document.body.appendChild(audio);

    await audio.play();

  } catch (err) {
    console.error(err);
    alert("Voice error: " + err.message);
  }
}