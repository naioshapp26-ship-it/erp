(() => {
  'use strict';

  const STORAGE_KEY = 'naiosh-voice-guide-prefs-v1';

  const LANGUAGES = [
    { id: 'ar', label: 'العربية', labelEn: 'Arabic' },
    { id: 'en', label: 'English', labelEn: 'English' },
    { id: 'ur', label: 'اُردو', labelEn: 'Urdu' }
  ];

  const ARABIC_DIALECTS = [
    { id: 'ar-SA', label: 'العربية الفصحى (السعودية)', short: 'فصحى' },
    { id: 'ar-EG', label: 'اللهجة المصرية', short: 'مصر' },
    { id: 'ar-AE', label: 'اللهجة الإماراتية', short: 'الإمارات' },
    { id: 'ar-KW', label: 'اللهجة الكويتية', short: 'الكويت' },
    { id: 'ar-QA', label: 'اللهجة القطرية', short: 'قطر' },
    { id: 'ar-BH', label: 'اللهجة البحرينية', short: 'البحرين' },
    { id: 'ar-OM', label: 'اللهجة العُمانية', short: 'عُمان' },
    { id: 'ar-JO', label: 'اللهجة الأردنية', short: 'الأردن' },
    { id: 'ar-LB', label: 'اللهجة اللبنانية', short: 'لبنان' },
    { id: 'ar-SY', label: 'اللهجة السورية', short: 'سوريا' },
    { id: 'ar-IQ', label: 'اللهجة العراقية', short: 'العراق' },
    { id: 'ar-MA', label: 'اللهجة المغربية', short: 'المغرب' },
    { id: 'ar-DZ', label: 'اللهجة الجزائرية', short: 'الجزائر' },
    { id: 'ar-TN', label: 'اللهجة التونسية', short: 'تونس' },
    { id: 'ar-YE', label: 'اللهجة اليمنية', short: 'اليمن' }
  ];

  const GUIDE_SCRIPTS = {
    'ar-SA': 'مرحباً بكم في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من حاضنات الأعمال والمسرّعات إلى المكاتب الإلكترونية والمنصات الرقمية. يمكنكم استكشاف المنتجات، حجز جولة، أو التسجيل معنا للبدء في رحلتكم نحو إدارة أعمال أكثر كفاءة.',
    'ar-EG': 'أهلاً بيكم في إمبراطورية نايوش. عندنا أنظمة ذكية بتدير البيزنس وبتسرّع النمو، من حاضنات الأعمال والمسرّعات لحد المكاتب الإلكترونية والمنصات. تقدروا تستكشفوا المنتجات، تحجزوا جولة، أو تسجّلوا معانا وتبدأوا رحلتكم.',
    'ar-AE': 'مرحبا في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. تقدرون تستكشفون المنتجات، تحجزون جولة، أو تسجّلون معنا للبدء.',
    'ar-KW': 'حياكم الله في إمبراطورية نايوش. عندنا أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات للمكاتب الإلكترونية والمنصات. تقدرون تستكشفون المنتجات، تحجزون جولة، أو تسجّلون معنا.',
    'ar-QA': 'أهلاً وسهلاً في إمبراطورية نايوش. نقدّم أنظمة ذكية لإدارة الأعمال وتسريع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. يمكنكم استكشاف المنتجات أو حجز جولة أو التسجيل معنا.',
    'ar-BH': 'مرحبا في إمبراطورية نايوش. أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. استكشفوا المنتجات أو احجزوا جولة أو سجّلوا معنا.',
    'ar-OM': 'أهلاً وسهلاً بكم في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. يمكنكم الاستكشاف أو حجز جولة أو التسجيل معنا.',
    'ar-JO': 'أهلاً وسهلاً في إمبراطورية نايوش. عندنا أنظمة ذكية بتدير الأعمال وبتسرّع النمو، من الحاضنات والمسرّعات للمكاتب الإلكترونية والمنصات. بتقدروا تستكشفوا المنتجات، تحجزوا جولة، أو تسجّلوا معنا.',
    'ar-LB': 'أهلا في إمبراطورية نايوش. عندنا أنظمة ذكية بتدير البيزنس وبتسرّع النمو، من الحاضنات والمسرّعات للمكاتب الإلكترونية والمنصات. فيكن تستكشفوا المنتجات، تحجزوا جولة، أو تسجّلوا معنا.',
    'ar-SY': 'أهلا وسهلا في إمبراطورية نايوش. عندنا أنظمة ذكية بتدير الأعمال وبتسرّع النمو، من الحاضنات والمسرّعات للمكاتب الإلكترونية والمنصات. فيكن تستكشفوا المنتجات أو تحجزوا جولة أو تسجّلوا معنا.',
    'ar-IQ': 'أهلاً وسهلاً بكم في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. تگدرون تستكشفون المنتجات، تحجزون جولة، أو تسجّلون ويانا.',
    'ar-MA': 'مرحبا بكم في إمبراطورية نايوش. كاين أنظمة ذكية كتسيّر الأعمال وكتسرّع النمو، من الحاضنات والمسرّعات حتى المكاتب الإلكترونية والمنصات. تقدروا تستكشفوا المنتجات، تحجزوا جولة، أو تسجّلوا معنا.',
    'ar-DZ': 'مرحبا بكم في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. تقدروا تستكشفوا المنتجات أو تحجزوا جولة أو تسجّلوا معنا.',
    'ar-TN': 'أهلا بيكم في إمبراطورية نايوش. عندنا أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات للمكاتب الإلكترونية والمنصات. تنجّموا تستكشفوا المنتجات، تحجزوا جولة، أو تسجّلوا معنا.',
    'ar-YE': 'مرحبا بكم في إمبراطورية نايوش. نقدّم أنظمة ذكية تدير الأعمال وتسرّع النمو، من الحاضنات والمسرّعات إلى المكاتب الإلكترونية والمنصات. تقدروا تستكشفوا المنتجات أو تحجزوا جولة أو تسجّلوا معنا.',
    en: 'Welcome to the NAIOSH Empire. We provide smart systems that manage businesses and accelerate growth — from business incubators and accelerators to electronic offices and digital platforms. Explore our products, book a tour, or register with us to start your journey toward more efficient business management.',
    ur: 'نایوش سلطنت میں خوش آمدید۔ ہم ذہین سسٹمز فراہم کرتے ہیں جو کاروبار کو سنبھالتے اور ترقی کو تیز کرتے ہیں — بزنس انکیوبیٹرز اور ایکسیلریٹرز سے لے کر الیکٹرانک دفاتر اور ڈیجیٹل پلیٹ فارمز تک۔ ہماری پروڈکٹس دیکھیں، ٹور بک کریں، یا ہمارے ساتھ رجسٹر ہو کر کاروبار کے زیادہ مؤثر انتظام کا سفر شروع کریں۔'
  };

  const state = {
    open: false,
    language: 'ar',
    dialect: 'ar-SA',
    rate: 1,
    speaking: false,
    paused: false,
    voices: [],
    anchor: 'hero'
  };

  let els = {};
  let utterance = null;

  const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

  const loadPrefs = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const prefs = JSON.parse(raw);
      if (prefs.language) state.language = prefs.language;
      if (prefs.dialect) state.dialect = prefs.dialect;
      if (typeof prefs.rate === 'number') state.rate = Math.min(2, Math.max(0.5, prefs.rate));
    } catch (_) {
      /* ignore */
    }
  };

  const savePrefs = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        language: state.language,
        dialect: state.dialect,
        rate: state.rate
      }));
    } catch (_) {
      /* ignore */
    }
  };

  const getVoiceLocale = () => {
    if (state.language === 'en') return 'en-US';
    if (state.language === 'ur') return 'ur-PK';
    return state.dialect || 'ar-SA';
  };

  const getScriptText = () => {
    if (state.language === 'en') return GUIDE_SCRIPTS.en;
    if (state.language === 'ur') return GUIDE_SCRIPTS.ur;
    return GUIDE_SCRIPTS[state.dialect] || GUIDE_SCRIPTS['ar-SA'];
  };

  const scoreVoice = (voice, locale) => {
    const lang = String(voice.lang || '').toLowerCase();
    const name = String(voice.name || '').toLowerCase();
    const target = String(locale || '').toLowerCase();
    const base = target.split('-')[0];
    let score = 0;

    if (lang === target) score += 100;
    else if (lang.startsWith(`${base}-`)) score += 70;
    else if (lang === base || lang.startsWith(base)) score += 40;
    else return -1;

    if (name.includes('neural') || name.includes('natural') || name.includes('premium')) score += 20;
    if (name.includes('google') || name.includes('microsoft') || name.includes('apple')) score += 10;
    if (voice.localService) score += 5;
    return score;
  };

  const pickVoice = (locale) => {
    if (!state.voices.length) return null;
    let best = null;
    let bestScore = -1;
    state.voices.forEach((voice) => {
      const score = scoreVoice(voice, locale);
      if (score > bestScore) {
        bestScore = score;
        best = voice;
      }
    });
    return best;
  };

  const refreshVoices = () => {
    if (!canSpeak()) return;
    state.voices = window.speechSynthesis.getVoices() || [];
  };

  const setStatus = (text, speaking = false) => {
    if (!els.status) return;
    els.status.textContent = text;
    els.status.classList.toggle('is-speaking', speaking);
  };

  const updatePreview = () => {
    if (els.preview) els.preview.textContent = getScriptText();
  };

  const updateDialectVisibility = () => {
    if (!els.dialectField) return;
    const show = state.language === 'ar';
    els.dialectField.hidden = !show;
    els.dialectSelect.disabled = !show;
  };

  const syncUi = () => {
    if (els.languageSelect) els.languageSelect.value = state.language;
    if (els.dialectSelect) els.dialectSelect.value = state.dialect;
    if (els.rateInput) els.rateInput.value = String(state.rate);
    if (els.rateValue) els.rateValue.textContent = `${state.rate.toFixed(1)}x`;
    updateDialectVisibility();
    updatePreview();
    document.querySelectorAll('.hero-voice-guide-btn, .voice-guide-fab').forEach((btn) => {
      btn.classList.toggle('is-active', state.open || state.speaking);
      btn.setAttribute('aria-expanded', state.open ? 'true' : 'false');
    });
    if (els.panel) {
      els.panel.classList.toggle('is-open', state.open);
      els.panel.setAttribute('aria-hidden', state.open ? 'false' : 'true');
      els.panel.dataset.anchor = state.anchor;
    }
  };

  const stopSpeech = () => {
    if (!canSpeak()) return;
    window.speechSynthesis.cancel();
    utterance = null;
    state.speaking = false;
    state.paused = false;
    setStatus('توقف التشغيل.');
    syncUi();
  };

  const pauseSpeech = () => {
    if (!canSpeak() || !state.speaking) return;
    if (state.paused) {
      window.speechSynthesis.resume();
      state.paused = false;
      setStatus('جاري متابعة الدليل الصوتي...', true);
    } else {
      window.speechSynthesis.pause();
      state.paused = true;
      setStatus('تم الإيقاف المؤقت.');
    }
    syncUi();
  };

  const speak = () => {
    if (!canSpeak()) {
      setStatus('المتصفح لا يدعم النطق الصوتي.');
      return;
    }

    refreshVoices();
    stopSpeech();

    const locale = getVoiceLocale();
    const text = getScriptText();
    utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = state.rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voice = pickVoice(locale);
    if (voice) utterance.voice = voice;

    utterance.onstart = () => {
      state.speaking = true;
      state.paused = false;
      setStatus(`يتم التشغيل الآن (${locale})...`, true);
      syncUi();
    };

    utterance.onend = () => {
      state.speaking = false;
      state.paused = false;
      utterance = null;
      setStatus('انتهى الدليل الصوتي.');
      syncUi();
    };

    utterance.onerror = () => {
      state.speaking = false;
      state.paused = false;
      utterance = null;
      setStatus('تعذر تشغيل الدليل الصوتي.');
      syncUi();
    };

    window.speechSynthesis.speak(utterance);
  };

  const openPanel = (anchor = 'hero') => {
    state.open = true;
    state.anchor = anchor;
    syncUi();
    if (els.panel) els.panel.focus();
    if (!state.speaking) speak(); // استماع بضغطة واحدة
  };

  const closePanel = () => {
    state.open = false;
    syncUi();
  };

  const togglePanel = (anchor = 'hero') => {
    if (state.open && state.anchor === anchor) closePanel();
    else openPanel(anchor);
  };

  const buildPanel = () => {
    const panel = document.createElement('aside');
    panel.id = 'voice-guide-panel';
    panel.className = 'voice-guide-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'voice-guide-title');
    panel.setAttribute('aria-hidden', 'true');
    panel.tabIndex = -1;
    panel.dataset.anchor = 'hero';

    panel.innerHTML = `
      <div class="voice-guide-panel-header">
        <h2 class="voice-guide-panel-title" id="voice-guide-title">
          <i class="fas fa-headset" aria-hidden="true"></i>
          <span>الدليل الصوتي</span>
        </h2>
        <button type="button" class="voice-guide-close" aria-label="إغلاق الدليل الصوتي">
          <i class="fas fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <div class="voice-guide-panel-body">
        <div class="voice-guide-field">
          <label for="voice-guide-language">اللغة</label>
          <select id="voice-guide-language">
            ${LANGUAGES.map((lang) => `<option value="${lang.id}">${lang.label}</option>`).join('')}
          </select>
        </div>
        <div class="voice-guide-field" id="voice-guide-dialect-field">
          <label for="voice-guide-dialect">اللهجة العربية</label>
          <select id="voice-guide-dialect">
            ${ARABIC_DIALECTS.map((d) => `<option value="${d.id}">${d.label}</option>`).join('')}
          </select>
        </div>
        <div class="voice-guide-field">
          <div class="voice-guide-speed-row">
            <label for="voice-guide-rate">سرعة الكلام</label>
            <span class="voice-guide-speed-value" id="voice-guide-rate-value">1.0x</span>
          </div>
          <input id="voice-guide-rate" type="range" min="0.5" max="2" step="0.1" value="1" />
        </div>
        <div class="voice-guide-controls">
          <button type="button" class="voice-guide-play" id="voice-guide-play">
            <i class="fas fa-play" aria-hidden="true"></i> تشغيل
          </button>
          <button type="button" class="voice-guide-pause" id="voice-guide-pause">
            <i class="fas fa-pause" aria-hidden="true"></i> إيقاف مؤقت
          </button>
          <button type="button" class="voice-guide-stop" id="voice-guide-stop">
            <i class="fas fa-stop" aria-hidden="true"></i> إيقاف
          </button>
        </div>
        <p class="voice-guide-status" id="voice-guide-status" role="status" aria-live="polite">اختر اللغة واللهجة ثم اضغط تشغيل.</p>
        <p class="voice-guide-preview" id="voice-guide-preview"></p>
      </div>
    `;

    document.body.appendChild(panel);
    return panel;
  };

  const ensureHeroButton = () => {
    const ctas = document.querySelector('.hero-ctas');
    if (!ctas || ctas.querySelector('.hero-voice-guide-btn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-voice-guide-btn magnetic-btn';
    btn.id = 'hero-voice-guide-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'voice-guide-panel');
    btn.setAttribute('aria-label', 'فتح الدليل الصوتي');
    btn.innerHTML = '<i class="fas fa-headset" aria-hidden="true"></i><span class="voice-guide-btn-label">الدليل الصوتي</span>';
    ctas.appendChild(btn);
  };

  const ensureFabButton = () => {
    const floating = document.querySelector('.floating-actions');
    if (!floating || floating.querySelector('.voice-guide-fab')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'voice-guide-fab';
    btn.id = 'voice-guide-fab';
    btn.title = 'الدليل الصوتي';
    btn.setAttribute('aria-label', 'الدليل الصوتي');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'voice-guide-panel');
    btn.innerHTML = '<i class="fas fa-headset" aria-hidden="true"></i>';
    floating.insertBefore(btn, floating.firstChild);
  };

  const bindEvents = () => {
    document.addEventListener('click', (event) => {
      const heroBtn = event.target.closest('#hero-voice-guide-btn, .hero-voice-guide-btn');
      if (heroBtn) {
        event.preventDefault();
        togglePanel('hero');
        return;
      }

      const fabBtn = event.target.closest('#voice-guide-fab, .voice-guide-fab');
      if (fabBtn) {
        event.preventDefault();
        togglePanel('fab');
        return;
      }

      if (event.target.closest('.voice-guide-close')) {
        closePanel();
        return;
      }

      if (state.open && els.panel && !els.panel.contains(event.target)
        && !event.target.closest('.hero-voice-guide-btn')
        && !event.target.closest('.voice-guide-fab')) {
        closePanel();
      }
    });

    els.languageSelect.addEventListener('change', () => {
      state.language = els.languageSelect.value;
      if (state.language !== 'ar') stopSpeech();
      savePrefs();
      syncUi();
    });

    els.dialectSelect.addEventListener('change', () => {
      state.dialect = els.dialectSelect.value;
      savePrefs();
      syncUi();
    });

    els.rateInput.addEventListener('input', () => {
      state.rate = Number(els.rateInput.value) || 1;
      if (els.rateValue) els.rateValue.textContent = `${state.rate.toFixed(1)}x`;
      savePrefs();
    });

    els.playBtn.addEventListener('click', () => speak());
    els.pauseBtn.addEventListener('click', () => pauseSpeech());
    els.stopBtn.addEventListener('click', () => stopSpeech());

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.open) closePanel();
    });

    if (canSpeak()) {
      refreshVoices();
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  };

  const init = () => {
    loadPrefs();
    ensureHeroButton();
    ensureFabButton();
    const panel = buildPanel();

    els = {
      panel,
      languageSelect: panel.querySelector('#voice-guide-language'),
      dialectField: panel.querySelector('#voice-guide-dialect-field'),
      dialectSelect: panel.querySelector('#voice-guide-dialect'),
      rateInput: panel.querySelector('#voice-guide-rate'),
      rateValue: panel.querySelector('#voice-guide-rate-value'),
      playBtn: panel.querySelector('#voice-guide-play'),
      pauseBtn: panel.querySelector('#voice-guide-pause'),
      stopBtn: panel.querySelector('#voice-guide-stop'),
      status: panel.querySelector('#voice-guide-status'),
      preview: panel.querySelector('#voice-guide-preview')
    };

    bindEvents();
    syncUi();

    if (!canSpeak()) {
      setStatus('المتصفح الحالي لا يدعم النطق الصوتي.');
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
