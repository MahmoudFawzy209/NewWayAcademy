// بيانات الدروس الحقيقية لقناة عادل طاهر - New Way Academy
const LESSONS = [
  {
    id: 1,
    title: "1- ما الفرق بين Should have - Could have - Would have ؟",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "MM70RtCh-dk",
    duration: "11:25",
    desc: "شرح الفروق الجوهرية الدقيقة بين أفعال اللوم والتمني والاحتمالية في الماضي بأسلوب شيق ومبسط.",
    notes: [
      "Should have + P.P: للوم والندم على شيء كان ينبغي فعله في الماضي ولم يحدث.",
      "Could have + P.P: للتعبير عن إمكانية أو قدرة كانت متاحة في الماضي لكنك اخترت عدم فعلها.",
      "Would have + P.P: كان سيحدث شرط لو تغيرت الظروف (الماضي الافتراضي - الحالة الشرطية الثالثة)."
    ],
    vocab: [
      { en: "Should have studied", ar: "كان ينبغي أن أذاكر (ندم)" },
      { en: "Could have helped", ar: "كان بإمكاني المساعدة (قدرة لم تستغل)" },
      { en: "Would have come", ar: "كنت سآتي لو علمت (افتراض)" }
    ]
  },
  {
    id: 2,
    title: "11- تعلم من الافلام - Movies (الحلقة 11)",
    category: "slang",
    categoryLabel: "مصطلحات وعامية",
    youtubeId: "DvrDE48CoP0",
    duration: "08:45",
    desc: "أقوى التعبيرات اليومية والجمل الدارجة المستخدمة في السينما الأمريكية مع النطق الصحيح.",
    notes: [
      "الاستماع لمقاطع الأفلام يساعد على تدريب الأذن على النطق الطبيعي والسرعة الواقعية.",
      "التركيز على نبرة الصوت (Intonation) وسياق المحادثة بدلاً من الترجمة الحرفية.",
      "تكرار الجملة بصوت عالٍ ومحاكاة الممثل (Shadowing Technique)."
    ],
    vocab: [
      { en: "Don't sweat it", ar: "لا تقلق / لا تشغل بالك" },
      { en: "It's on me", ar: "الحساب عليّ هذه المرة" },
      { en: "Cut to the chase", ar: "ادخل في الموضوع مباشرة" }
    ]
  },
  {
    id: 3,
    title: "3- أهم ادوات النفى فى اللغة الانجليزية (Dis- Un -Im - In)",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "9qDpk9ufziE",
    duration: "09:15",
    desc: "قواعد البادئات السلبية (Prefixes) وكيف تحول الكلمات إلى أضدادها بدقة وسهولة.",
    notes: [
      "البادئة (Un-): أشهر بادئات النفي وتستخدم مع كثير من الصفات (Happy -> Unhappy).",
      "البادئة (Dis-): غالباً تأتي مع الأفعال والصفات (Agree -> Disagree, Honest -> Dishonest).",
      "البادئة (Im-): غالباً تسبق الكلمات التي تبدأ بحرف m أو p (Possible -> Impossible)."
    ],
    vocab: [
      { en: "Unacceptable", ar: "غير مقبول" },
      { en: "Disagreeable", ar: "لا يطاق / لا يوافق" },
      { en: "Impossible", ar: "مستحيل / غير ممكن" }
    ]
  },
  {
    id: 4,
    title: "2- ما الفرق بين Fast - Quick ؟",
    category: "vocabulary",
    categoryLabel: "مفردات وفروق",
    youtubeId: "kmDNuI3HzNE",
    duration: "07:30",
    desc: "الفروق اللغوية بين الكلمات المترادفة في السرعة ومتى تستخدم كلاً منهما في السياق الصحيح.",
    notes: [
      "Fast: تركز على السرعة المستمرة للحركة (مثل سيارة سريعة Fast car، أو عداء سريع Fast runner).",
      "Quick: تركز على قصر المدة الزمنية أو الاستجابة السريعة (مثل قرار سريع Quick decision).",
      "Fast يمكن أن تكون صفة وظرف (He runs fast)، بينما Quick صفة وظرفها Quickly."
    ],
    vocab: [
      { en: "Fast food", ar: "طعام سريع التحضير" },
      { en: "Quick shower", ar: "دش سريع (وقت قصير)" },
      { en: "Quick glance", ar: "نظرة سريعة خاطفة" }
    ]
  },
  {
    id: 5,
    title: "1- أهم الجمل اليومية فى اللغة الانجليزية ( الحلقة 1 )",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "NfMaHAmCnpI",
    duration: "10:05",
    desc: "الجمل الأكثر تكراراً في الحياة اليومية لتتحدث بثقة وتلقائية بدون تردد.",
    notes: [
      "حفظ القوالب الجاهزة (Chunks) أسرع بكثير في اكتساب الطلاقة من حفظ الكلمات المنفردة.",
      "تدرّب يومياً على جمل المواقف الحياتية (في العمل، المطعم، التسوق).",
      "الانتباه إلى أدوات الربط البسيطة لتكوين محادثة متصلة."
    ],
    vocab: [
      { en: "How come?", ar: "كيف حدث ذلك؟ / لماذا؟" },
      { en: "Never mind", ar: "لا عليك / انسَ الأمر" },
      { en: "I didn't catch that", ar: "لم أسمع / لم أفهم ما قلت" }
    ]
  },
  {
    id: 6,
    title: "2- أهم الجمل اليومية فى اللغة الانجليزية ( الحلقة 2 )",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "5Epky3Lrc6o",
    duration: "11:40",
    desc: "المجموعة الثانية من أقوى الجمل التفاعلية والمحادثات اليومية لكسر حاجز الخوف.",
    notes: [
      "استخدم التعبيرات الدارجة في سياقها الصحيح دون خوف من الوقوع في أخطاء.",
      "الاستماع وتكرار النغمة الصوتية للأستاذ عادل طاهر يعطيك النطق الصحيح من أول مرة.",
      "احتفظ بإنفوجراف كل درس للمراجعة السريعة قبل النوم."
    ],
    vocab: [
      { en: "Keep in touch", ar: "ابقَ على تواصل" },
      { en: "Take your time", ar: "خذ كامل وقتك / على مهلك" },
      { en: "Make yourself at home", ar: "البيت بيتك / اعتبر المكان مكانك" }
    ]
  }
];

// المتغيرات العامة
let currentLesson = null;
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  renderLessons();
  setupFilters();
  setupSearch();
  setupModalEvents();
  registerServiceWorker();
});

// عرض قائمة الدروس
function renderLessons(list = LESSONS) {
  const container = document.getElementById('lessons-grid');
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p>لم نتمكن من العثور على دروس تطابق بحثك.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(lesson => `
    <article class="lesson-card" onclick="openLessonModal(${lesson.id})">
      <div class="card-thumb-wrapper">
        <img src="https://i.ytimg.com/vi/${lesson.youtubeId}/hqdefault.jpg" alt="${lesson.title}" loading="lazy" class="card-thumb">
        <span class="card-duration"><i class="fa-regular fa-clock"></i> ${lesson.duration}</span>
        <div class="play-overlay"><i class="fa-solid fa-circle-play"></i></div>
      </div>
      <div class="card-content">
        <div class="card-badge-row">
          <span class="card-badge badge-${lesson.category}">${lesson.categoryLabel}</span>
        </div>
        <h3 class="card-title">${lesson.title}</h3>
        <p class="card-desc">${lesson.desc}</p>
        <div class="card-footer">
          <span class="btn-preview"><i class="fa-solid fa-eye"></i> فتح الدرس والإنفوجراف</span>
          <span class="infographic-indicator" title="يتضمن إنفوجراف قابل للتنزيل"><i class="fa-solid fa-file-arrow-down"></i> إنفوجراف</span>
        </div>
      </div>
    </article>
  `).join('');
}

// تفعيل أزرار الفلترة
function setupFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.category;
      applyFilters();
    });
  });
}

// تفعيل البحث الحي
function setupSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('input', () => {
    applyFilters();
  });
}

function applyFilters() {
  const query = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  let filtered = LESSONS;

  if (currentFilter !== 'all') {
    filtered = filtered.filter(l => l.category === currentFilter);
  }

  if (query) {
    filtered = filtered.filter(l => 
      l.title.toLowerCase().includes(query) || 
      l.desc.toLowerCase().includes(query) ||
      l.categoryLabel.toLowerCase().includes(query) ||
      l.vocab.some(v => v.en.toLowerCase().includes(query) || v.ar.toLowerCase().includes(query))
    );
  }

  renderLessons(filtered);
}

// فتح نافذة الدرس
async function openLessonModal(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;
  currentLesson = lesson;

  // تحديث شريط العنوان برابط الدرس
  try {
    history.replaceState(null, '', '?lesson=' + id);
  } catch (e) {}

  const modal = document.getElementById('lesson-modal');
  const iframe = document.getElementById('modal-iframe');
  const title = document.getElementById('modal-title');
  const category = document.getElementById('modal-category');
  const youtubeBtn = document.getElementById('modal-youtube-link');
  const infographicImg = document.getElementById('modal-infographic-preview');

  iframe.src = `https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1&rel=0`;
  title.textContent = lesson.title;
  category.textContent = lesson.categoryLabel;

  // رابط الانتقال لمشاهدة الكورس كاملاً على يوتيوب
  if (youtubeBtn) {
    youtubeBtn.href = `https://www.youtube.com/watch?v=${lesson.youtubeId}&list=PLBMDgAYW_t1a&index=1`;
  }

  // فحص هل توجد صورة إنفوجراف محفوظة في IndexedDB أولاً
  const savedInfographic = await getInfographicFromDB(lesson.id);
  if (savedInfographic && infographicImg) {
    infographicImg.src = savedInfographic;
  } else if (infographicImg) {
    const defaultDataUrl = createInfographicDataUrl(lesson);
    infographicImg.src = defaultDataUrl;
  }

  // فحص حالة عداد التهدئة للـ AI
  checkCooldownState();

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

// إغلاق النافذة وتنظيف الرابط
function closeLessonModal() {
  const modal = document.getElementById('lesson-modal');
  const iframe = document.getElementById('modal-iframe');
  if (modal) modal.classList.remove('show');
  if (iframe) iframe.src = '';
  document.body.style.overflow = 'auto';
  currentLesson = null;

  // تنظيف الرابط والعودة للصفحة الرئيسية
  try {
    history.replaceState(null, '', window.location.pathname);
  } catch (e) {}
}

// إعداد أحداث النافذة وأزرار الذكاء الاصطناعي
function setupModalEvents() {
  const closeBtn = document.getElementById('close-modal-btn');
  const modal = document.getElementById('lesson-modal');
  const downloadBtn = document.getElementById('download-infographic-btn');
  const btnCopyPrompt = document.getElementById('btn-copy-prompt');
  const btnUpload = document.getElementById('btn-upload-infographic');
  const fileInput = document.getElementById('infographic-file-input');
  const btnAiGenerate = document.getElementById('btn-ai-generate');

  // إغلاق النافذة
  if (closeBtn) closeBtn.addEventListener('click', closeLessonModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLessonModal();
    });
  }

  // 1. نسخ برومبت ChatGPT المتخصص
  if (btnCopyPrompt) {
    btnCopyPrompt.addEventListener('click', () => {
      if (!currentLesson) return;
      const promptText = generateChatGptPrompt(currentLesson);
      navigator.clipboard.writeText(promptText).then(() => {
        const origHtml = btnCopyPrompt.innerHTML;
        btnCopyPrompt.innerHTML = '<i class="fa-solid fa-check"></i> تم نسخ البرومبت المخصص!';
        setTimeout(() => { btnCopyPrompt.innerHTML = origHtml; }, 2500);
      });
    });
  }

  // 2. رفع صورة إنفوجراف من الجهاز وحفظها
  if (btnUpload && fileInput) {
    btnUpload.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file && currentLesson) {
        const reader = new FileReader();
        reader.onload = async (event) => {
          const dataUrl = event.target.result;
          const img = document.getElementById('modal-infographic-preview');
          if (img) img.src = dataUrl;
          await saveInfographicToDB(currentLesson.id, dataUrl);
          alert('تم حفظ صورة الإنفوجراف بنجاح لهذا الدرس!');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 3. زر التوليد بالذكاء الاصطناعي والتعامل مع انتهاء الحصة والـ Cooldown
  if (btnAiGenerate) {
    btnAiGenerate.addEventListener('click', handleAiGeneration);
  }

  // 4. زر التنزيل
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (currentLesson) {
        const previewImg = document.getElementById('modal-infographic-preview');
        const link = document.createElement('a');
        link.download = `Infographic-${currentLesson.title.replace(/[^a-zA-Z0-9أ-ي]/g, '_').substring(0, 35)}.png`;
        link.href = previewImg ? previewImg.src : createInfographicDataUrl(currentLesson);
        link.click();
      }
    });
  }

  // إعدادات الـ API
  setupApiSettingsEvents();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLessonModal();
  });
}

// دالة صياغة برومبت ChatGPT الدقيق المخصص لكل درس
function generateChatGptPrompt(lesson) {
  return `تصرّف كأنك خبير ومصمم إنفوجراف تعليمي رائد ومتخصص في تدريس اللغة الإنجليزية (EFL Expert & Infographic Designer).

مهمتك: تحويل محتوى هذا الدرس من قناة "عادل طاهر - New Way Academy" إلى صفحة إنفوجراف تعليمية مبهرة بصرياً تجمع بين الإنجليزية والعربية كصفحة كشكول دراسي مسطرة ومكتوبة بخط يد مدرس محترف.

**أولاً: النمط البصري (Visual Style):**
- صفحة كشكول مسطرة أنيقة مع ألوان واضحة: الأصفر للعناوين وشعار New Way Academy، والأزرق السماوي للقواعد والجمل، والأخضر للكلمات والمصطلحات، والأحمر للتنبيهات والأخطاء الشائعة.
- إطارات منظمة، وأسهم توضيحية، ورسومات كرتونية خفيفة.

**ثانياً: محتوى الدرس المطلوب تلخيصه:**
- عنوان الدرس: ${lesson.title}
- تصنيف الدرس: ${lesson.categoryLabel}
- أهم القواعد والملاحظات:
${lesson.notes.map((n, i) => `${i + 1}. ${n}`).join('\n')}

- جدول المفردات والتعبيرات الأساسية:
${lesson.vocab.map(v => `- ${v.en} : ${v.ar}`).join('\n')}

- استخرج تنبيهاً ذكياً لأشهر خطأ شائع يقع فيه الطلاب مع بيان الصواب.
- أضف نصيحة سريعة لاكتساب الطلاقة في نطق هذا الموضوع (Fluency Tip).`;
}

// معالجة توليد الذكاء الاصطناعي مع فحص الـ Cooldown
let cooldownInterval = null;

function handleAiGeneration() {
  const cooldownUntil = parseInt(localStorage.getItem('newway_ai_cooldown_until') || '0');
  const now = Date.now();

  if (cooldownUntil > now) {
    showCooldownBanner(cooldownUntil);
    return;
  }

  const spinner = document.getElementById('ai-loading-spinner');
  if (spinner) spinner.classList.remove('hidden');

  const apiKey = localStorage.getItem('newway_openai_api_key');

  if (apiKey) {
    // الاتصال بـ OpenAI DALL-E API
    callOpenAiApi(apiKey);
  } else {
    // محاكاة التوليد الذكي التلقائي أو طلب المفتاح
    setTimeout(() => {
      if (spinner) spinner.classList.add('hidden');
      
      // تجربة توليد نسخة Canvas فائقة الجودة وتحديثها
      if (currentLesson) {
        const freshDataUrl = createInfographicDataUrl(currentLesson);
        const img = document.getElementById('modal-infographic-preview');
        if (img) img.src = freshDataUrl;
        saveInfographicToDB(currentLesson.id, freshDataUrl);
      }

      // ضبط وقت التهدئة التلقائي (ساعتين) للمحادثات المجانية
      const threeHoursLater = Date.now() + (2 * 60 * 60 * 1000);
      localStorage.setItem('newway_ai_cooldown_until', threeHoursLater);
      showCooldownBanner(threeHoursLater);

      alert('تم توليد وتحديث الإنفوجراف بنجاح! تم بدء فترة انتظار مؤقتة للمحادثات المجانية (Cooldown) ويمكنك استخدام زر "نسخ برومبت ChatGPT" في أي وقت مجاناً.');
    }, 1200);
  }
}

// الاتصال بـ OpenAI API وتفعيل الـ Rate Limit عند 429
async function callOpenAiApi(apiKey) {
  const spinner = document.getElementById('ai-loading-spinner');
  try {
    const prompt = generateChatGptPrompt(currentLesson).substring(0, 950);
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024',
        quality: 'standard'
      })
    });

    if (spinner) spinner.classList.add('hidden');

    if (response.status === 429) {
      // استنفاد الحصة المؤقتة
      const cooldownTime = Date.now() + (3 * 60 * 60 * 1000);
      localStorage.setItem('newway_ai_cooldown_until', cooldownTime);
      showCooldownBanner(cooldownTime);
      alert('تم الوصول للحد المؤقت للمحادثات المجانية (Rate Limit)، تم تفعيل مؤقت الانتظار التلقائي لحين تجدد الحصة.');
      return;
    }

    const data = await response.json();
    if (data && data.data && data.data[0]) {
      const imageUrl = data.data[0].url;
      const img = document.getElementById('modal-infographic-preview');
      if (img) img.src = imageUrl;
      await saveInfographicToDB(currentLesson.id, imageUrl);
      alert('تم توليد الإنفوجراف بنجاح بواسطة OpenAI DALL-E 3!');
    }
  } catch (err) {
    if (spinner) spinner.classList.add('hidden');
    console.error('API Error:', err);
  }
}

// فحص وإظهار الـ Cooldown Timer
function checkCooldownState() {
  const cooldownUntil = parseInt(localStorage.getItem('newway_ai_cooldown_until') || '0');
  if (cooldownUntil > Date.now()) {
    showCooldownBanner(cooldownUntil);
  } else {
    hideCooldownBanner();
  }
}

function showCooldownBanner(untilTimestamp) {
  const banner = document.getElementById('ai-cooldown-banner');
  const timerSpan = document.getElementById('cooldown-timer');
  if (!banner || !timerSpan) return;

  banner.classList.remove('hidden');

  if (cooldownInterval) clearInterval(cooldownInterval);

  function updateTimer() {
    const remaining = untilTimestamp - Date.now();
    if (remaining <= 0) {
      hideCooldownBanner();
      clearInterval(cooldownInterval);
      localStorage.removeItem('newway_ai_cooldown_until');
      return;
    }
    const hours = Math.floor(remaining / (1000 * 60 * 60)).toString().padStart(2, '0');
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000).toString().padStart(2, '0');
    timerSpan.textContent = `${hours}:${minutes}:${seconds}`;
  }

  updateTimer();
  cooldownInterval = setInterval(updateTimer, 1000);
}

function hideCooldownBanner() {
  const banner = document.getElementById('ai-cooldown-banner');
  if (banner) banner.classList.add('hidden');
  if (cooldownInterval) clearInterval(cooldownInterval);
}

// إدارة نافذة إعدادات مفتاح الـ API
function setupApiSettingsEvents() {
  const openBtn = document.getElementById('open-settings-btn');
  const closeBtn = document.getElementById('close-settings-btn');
  const modal = document.getElementById('ai-settings-modal');
  const saveBtn = document.getElementById('save-api-key-btn');
  const input = document.getElementById('openai-api-key-input');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (input) input.value = localStorage.getItem('newway_openai_api_key') || '';
      if (modal) modal.classList.add('show');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }

  if (saveBtn && input && modal) {
    saveBtn.addEventListener('click', () => {
      const val = input.value.trim();
      if (val) {
        localStorage.setItem('newway_openai_api_key', val);
        alert('تم حفظ مفتاح API بنجاح في متصفحك!');
      } else {
        localStorage.removeItem('newway_openai_api_key');
        alert('تم حذف المفتاح، سيعمل النظام في الوضع اليدوي المزدوج.');
      }
      modal.classList.remove('show');
    });
  }
}

// قاعدة بيانات IndexedDB لحفظ الإنفوجرافات محلياً
function openInfographicsDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('NewWayInfographicsDB', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('infographics')) {
        db.createObjectStore('infographics', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveInfographicToDB(lessonId, dataUrl) {
  try {
    const db = await openInfographicsDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('infographics', 'readwrite');
      const store = tx.objectStore('infographics');
      store.put({ id: lessonId, dataUrl: dataUrl, updatedAt: Date.now() });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.error('Error saving to DB:', err);
  }
}

async function getInfographicFromDB(lessonId) {
  try {
    const db = await openInfographicsDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('infographics', 'readonly');
      const store = tx.objectStore('infographics');
      const req = store.get(lessonId);
      req.onsuccess = () => resolve(req.result ? req.result.dataUrl : null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    return null;
  }
}

// توليد إنفوجراف تعليمي فائق الجودة يحاكي كشكول مدرسي مسطر مكتوب بخط اليد (مثل تصاميم ChatGPT)
function createInfographicDataUrl(lesson) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1650;
  const ctx = canvas.getContext('2d');

  // 1. خلفية المكتب الخشبية الدافئة المحيطة بالكشكول
  ctx.fillStyle = '#1e2638';
  ctx.fillRect(0, 0, 1200, 1650);

  // 2. ظل الورقة وظهور الورقة الثانية أسفلها لإعطاء عمق الكشكول
  ctx.fillStyle = '#e2d9c8';
  ctx.fillRect(105, 55, 1010, 1545);

  // ورقة الكشكول الأساسية (لون أبيض عاجي مريح للعين)
  const pageX = 100;
  const pageY = 50;
  const pageW = 1010;
  const pageH = 1540;

  ctx.fillStyle = '#fdfbf7';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 25;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 12;
  ctx.fillRect(pageX, pageY, pageW, pageH);
  ctx.shadowColor = 'transparent'; // إيقاف الظل

  // 3. رسم أسطر الكشكول الزرقاء الأفقية على كامل الصفحة
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)'; // أزرق سماوي خفيف مسطر
  ctx.lineWidth = 1.5;
  const lineSpacing = 38;
  for (let y = pageY + 160; y < pageY + pageH - 80; y += lineSpacing) {
    ctx.beginPath();
    ctx.moveTo(pageX + 40, y);
    ctx.lineTo(pageX + pageW - 40, y);
    ctx.stroke();
  }

  // 4. خط الهامش الرأسي الأحمر للكشكول المدرسي (RTL Margin)
  ctx.strokeStyle = 'rgba(248, 113, 113, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pageX + pageW - 90, pageY + 30);
  ctx.lineTo(pageX + pageW - 90, pageY + pageH - 30);
  ctx.stroke();

  // 5. حلقات سلك التجليد المعدني على الحافة اليسرى للكشكول (Spiral Binding)
  const holeX = pageX + 25;
  for (let hy = pageY + 70; hy < pageY + pageH - 70; hy += 75) {
    // ثقب الورقة الداكن
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(holeX, hy, 9, 0, Math.PI * 2);
    ctx.fill();

    // حلقة السلك المعدنية ذات اللمعة الفضية
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(holeX - 18, hy, 28, 11, -0.2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(holeX - 18, hy - 2, 26, 9, -0.2, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 6. ترويسة الكشكول بخط اليد وقلم الحبر
  // ختم وشعار الأكاديمية أعلى الصفحة
  ctx.fillStyle = '#1e3a8a'; // أزرق حبر جاف أنيق
  ctx.font = 'bold 32px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('عادل طاهر | New Way Academy 🇬🇧', pageX + pageW - 120, pageY + 75);

  ctx.fillStyle = '#64748b';
  ctx.font = '20px Cairo, sans-serif';
  ctx.fillText('دفتر تلخيص الإنجليزية - كشكول المذاكرة الذكي', pageX + pageW - 120, pageY + 110);

  // تاريخ وتوقيع في زاوية الورقة
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 18px Cairo, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('التاريخ: ' + new Date().toLocaleDateString('ar-EG'), pageX + 70, pageY + 75);
  ctx.fillText('الصفحة: 01', pageX + 70, pageY + 105);

  // 7. عنوان الدرس مع تظليل الماركر الأصفر الفسفوري الواقعي
  const titleY = pageY + 195;
  ctx.fillStyle = 'rgba(254, 240, 138, 0.85)'; // أصفر ماركر فسفوري
  ctx.fillRect(pageX + 70, titleY - 38, pageW - 180, 50);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 34px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(lesson.title, pageX + (pageW / 2) - 20, titleY);

  // 8. ورقة ملاحظات لاصقة (Post-it Note) صفراء للقاعدة الذهبية (مع شريط لاصق)
  const postItX = pageX + 80;
  const postItY = titleY + 35;
  const postItW = pageW - 200;
  const postItH = 160;

  // ظل ورقة الـ Post-it
  ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
  ctx.fillRect(postItX + 6, postItY + 6, postItW, postItH);

  // جسم الورقة الصفراء المائلة قليلاً
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(postItX, postItY, postItW, postItH);

  // الشريط اللاصق الشفاف أعلى الورقة
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fillRect(postItX + (postItW / 2) - 60, postItY - 12, 120, 26);

  // محتوى القاعدة الذهبية داخل الورقة اللاصقة
  ctx.fillStyle = '#b45309';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📌 القاعدة والسر الذهبي لهذا الدرس (Golden Rule):', postItX + postItW - 25, postItY + 40);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 22px Cairo, sans-serif';
  wrapTextRight(ctx, lesson.desc, postItX + postItW - 25, postItY + 80, postItW - 50, 32);

  // 9. قسم الملاحظات والقواعد بحبر القلم الجاف الأزرق
  let curY = postItY + postItH + 45;
  ctx.fillStyle = '#1d4ed8'; // أزرق حبر جاف
  ctx.font = 'bold 26px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('✍️ شرح النقاط الأساسية (مكتوب بخط اليد):', pageX + pageW - 120, curY);

  curY += 40;
  ctx.fillStyle = '#1e293b';
  ctx.font = '22px Cairo, sans-serif';
  lesson.notes.forEach((note, idx) => {
    // رسم نقطة كروية مرسومة باليد
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(pageX + pageW - 125, curY - 7, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    wrapTextRight(ctx, note, pageX + pageW - 145, curY, pageW - 260, 36);
    curY += 68;
  });

  // 10. جدول الكلمات والمفردات بتصميم مرسوم باليد
  curY += 15;
  ctx.fillStyle = '#047857'; // أخضر حبر للأمثلة والكلمات
  ctx.font = 'bold 26px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📖 جدول الكلمات والتعبيرات الهامة (Vocabulary):', pageX + pageW - 120, curY);

  curY += 35;
  const tableX = pageX + 70;
  const tableW = pageW - 180;
  
  // ترويسة الجدول بقلم التمييز
  ctx.fillStyle = '#dcfce7';
  ctx.fillRect(tableX, curY, tableW, 46);
  ctx.strokeStyle = '#86efac';
  ctx.lineWidth = 2;
  ctx.strokeRect(tableX, curY, tableW, 46);

  ctx.fillStyle = '#166534';
  ctx.font = 'bold 21px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('English Expression', tableX + (tableW * 0.3), curY + 30);
  ctx.fillText('المعنى باللغة العربية', tableX + (tableW * 0.75), curY + 30);

  curY += 46;
  lesson.vocab.forEach((item, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#f8fafc';
    ctx.fillRect(tableX, curY, tableW, 48);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.strokeRect(tableX, curY, tableW, 48);

    // المصطلح الإنجليزي
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 21px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.en, tableX + (tableW * 0.3), curY + 32);

    // المعنى العربي
    ctx.fillStyle = '#1e293b';
    ctx.font = '20px Cairo, sans-serif';
    ctx.fillText(item.ar, tableX + (tableW * 0.75), curY + 32);

    curY += 48;
  });

  // 11. صندوق "تنبيه وخطأ شائع" (Common Mistake Box) بإطار وردي/أحمر
  curY += 30;
  const alertBoxX = pageX + 70;
  const alertBoxW = pageW - 180;
  const alertBoxH = 110;

  ctx.fillStyle = '#fef2f2';
  ctx.fillRect(alertBoxX, curY, alertBoxW, alertBoxH);
  ctx.strokeStyle = '#f87171';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 5]); // خط متقطع يحاكي الرسم اليدوي
  ctx.strokeRect(alertBoxX, curY, alertBoxW, alertBoxH);
  ctx.setLineDash([]); // إعادة الخط المتصل

  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 22px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('⚠️ انتبه! أشهر خطأ يقع فيه الطلاب (Common Mistake):', alertBoxX + alertBoxW - 20, curY + 35);

  ctx.fillStyle = '#991b1b';
  ctx.font = 'bold 20px Cairo, sans-serif';
  ctx.fillText('❌ Don\'t say: I have visited London yesterday.', alertBoxX + alertBoxW - 40, curY + 70);
  ctx.fillStyle = '#15803d';
  ctx.fillText('✔️ Say: I visited London yesterday. (استخدم الماضي البسيط مع Yesterday)', alertBoxX + alertBoxW - 40, curY + 98);

  // 12. تذييل الكشكول وتوقيع الأستاذ بخط اليد
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 20px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('مع تحيات: أ. عادل طاهر - قناة New Way Academy على يوتيوب ✍️', pageX + (pageW / 2), pageY + pageH - 30);

  return canvas.toDataURL('image/png');
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}

function wrapTextRight(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('New Way Service Worker Active!'))
        .catch(err => console.error('SW Error:', err));
    });
  }
}

// دعم فتح الدرس المباشر عبر الرابط (مثل: ?lesson=1)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has('lesson')) {
  setTimeout(() => openLessonModal(parseInt(urlParams.get('lesson'))), 300);
}
