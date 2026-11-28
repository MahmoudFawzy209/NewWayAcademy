// بيانات الدروس الحقيقية لقناة عادل طاهر - New Way Academy
const LESSONS = [
  {
    id: 1,
    title: "1- ما الفرق بين Should have - Could have - Would have ؟",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "MM70RtCh-dk",
    duration: "11:25",
    desc: "شرح الفروق الجوهرية الدقيقة بين أفعال اللوم والتمني والاحتمالية في الماضي بأسلوب شيق ومبسط",
    notes: [
      "قاعدة Should have + P.P: للوم والندم على شيء كان ينبغي فعله في الماضي ولم يحدث",
      "قاعدة Could have + P.P: للتعبير عن إمكانية أو قدرة كانت متاحة في الماضي لكنك لم تفعلها",
      "قاعدة Would have + P.P: للتعبير عما كان سيحدث لو تغيرت الظروف (الماضي الافتراضي)"
    ],
    vocab: [
      { en: "Should have studied", ar: "كان ينبغي أن أذاكر (ندم)" },
      { en: "Could have helped", ar: "كان بإمكاني المساعدة (قدرة)" },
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
    desc: "أقوى التعبيرات اليومية والجمل الدارجة المستخدمة في السينما الأمريكية مع النطق الصحيح",
    notes: [
      "الاستماع لمقاطع الأفلام يساعد على تدريب الأذن على النطق الطبيعي والسرعة الواقعية",
      "التركيز على نبرة الصوت (Intonation) وسياق المحادثة بدلاً من الترجمة الحرفية",
      "تكرار الجملة بصوت عالٍ ومحاكاة نطق الممثل (Shadowing Technique)"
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
    desc: "قواعد البادئات السلبية (Prefixes) وكيف تحول الكلمات إلى أضدادها بدقة وسهولة",
    notes: [
      "البادئة Un-: أشهر بادئات النفي وتستخدم مع كثير من الصفات (Happy -> Unhappy)",
      "البادئة Dis-: غالباً تأتي مع الأفعال والصفات (Agree -> Disagree, Honest -> Dishonest)",
      "البادئة Im-: غالباً تسبق الكلمات التي تبدأ بحرف m أو p (Possible -> Impossible)"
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
    desc: "الفروق اللغوية بين الكلمات المترادفة في السرعة ومتى تستخدم كلاً منهما في السياق الصحيح",
    notes: [
      "كلمة Fast: تركز على السرعة المستمرة للحركة (مثل سيارة سريعة Fast car)",
      "كلمة Quick: تركز على قصر المدة الزمنية أو الاستجابة السريعة (مثل قرار سريع Quick decision)",
      "الفارق النحوي: كلمة Fast تأتي صفة وظرفاً، بينما Quick صفة وظرفها Quickly"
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
    desc: "الجمل الأكثر تكراراً في الحياة اليومية لتتحدث بثقة وتلقائية بدون تردد",
    notes: [
      "حفظ القوالب الجاهزة (Chunks) أسرع بكثير في اكتساب الطلاقة من حفظ الكلمات المنفردة",
      "التدرب اليومي على جمل المواقف الحياتية في العمل والمطعم والتسوق",
      "الانتباه إلى أدوات الربط البسيطة لتكوين محادثة متصلة وواثقة"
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
    desc: "المجموعة الثانية من أقوى الجمل التفاعلية والمحادثات اليومية لكسر حاجز الخوف",
    notes: [
      "استخدم التعبيرات الدارجة في سياقها الصحيح دون خوف من الوقوع في أخطاء",
      "الاستماع وتكرار النغمة الصوتية للأستاذ عادل طاهر يعطيك النطق الصحيح من أول مرة",
      "احتفظ بإنفوجراف كل درس للمراجعة السريعة قبل النوم"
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
let isLessonsExpanded = false;

// دالة تهيئة التطبيق
function initApp() {
  setupThemeToggle();
  setupLoadMoreBtn();
  renderLessons();
  setupFilters();
  setupSearch();
  setupModalEvents();
  registerServiceWorker();

  // فحص رابط الدرس المباشر بعد تجهيز الواجهة بالكامل
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('lesson')) {
    const lessonId = parseInt(urlParams.get('lesson'));
    if (!isNaN(lessonId)) {
      openLessonModal(lessonId);
    }
  }
}

// دالة التحكم بالوضع الليلي والنهاري (مثل موقع شيفرة)
function setupThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('newway_theme') || 'dark';
  applyTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-theme');
    const newTheme = isLight ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem('newway_theme', newTheme);
  });
}

function applyTheme(theme) {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (theme === 'light') {
    document.body.classList.add('light-theme');
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #f59e0b;"></i>';
  } else {
    document.body.classList.remove('light-theme');
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-moon" style="color: #38bdf8;"></i>';
  }
}

// زر مشاهدة باقي الدروس
function setupLoadMoreBtn() {
  const btn = document.getElementById('load-more-lessons-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    isLessonsExpanded = true;
    applyFilters();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// عرض قائمة الدروس مع ميزة عرض أول 3 دروس فقط
function renderLessons(list = LESSONS) {
  const container = document.getElementById('lessons-grid');
  const loadMoreBox = document.getElementById('load-more-container');
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass"></i>
        <p>لم نتمكن من العثور على دروس تطابق بحثك.</p>
      </div>
    `;
    if (loadMoreBox) loadMoreBox.style.display = 'none';
    return;
  }

  // عرض أول 3 دروس فقط في البداية ما لم يضغط الزائر على زر التوسيع
  const displayList = (!isLessonsExpanded && list.length > 3) ? list.slice(0, 3) : list;

  if (loadMoreBox) {
    if (!isLessonsExpanded && list.length > 3) {
      loadMoreBox.style.display = 'flex';
    } else {
      loadMoreBox.style.display = 'none';
    }
  }

  container.innerHTML = displayList.map(lesson => `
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

  // فتح النافذة فوراً دون أي تأخير
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';

  // رسم إنفوجراف الكشكول المسطر الجديد فوراً
  if (infographicImg) {
    infographicImg.src = createInfographicDataUrl(lesson);
  }

  // فحص حالة عداد التهدئة للـ AI
  checkCooldownState();

  // فحص هل توجد صورة إنفوجراف مخصصة تم رفعها ومحفوظة في IndexedDB
  const savedInfographic = await getInfographicFromDB(lesson.id);
  if (savedInfographic && infographicImg) {
    infographicImg.src = savedInfographic;
  }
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

  // إغلاق النافذة فقط وحصرياً عند الضغط على زر العودة
  if (closeBtn) closeBtn.addEventListener('click', closeLessonModal);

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

- تذييل صفحة الكشكول في الأسفل بالتوقيع: "مع تحيات الأستاذ/ عادل طاهر ✍️".
- أضف نصيحة سريعة ومبسطة لاكتساب الطلاقة (Fluency Tip).`;
}

// معالجة توليد الذكاء الاصطناعي
function handleAiGeneration() {
  const spinner = document.getElementById('ai-loading-spinner');
  if (spinner) spinner.classList.remove('hidden');

  const apiKey = localStorage.getItem('newway_openai_api_key');

  if (apiKey) {
    callOpenAiApi(apiKey);
  } else {
    // توليد فوري لنسخة الكشكول المسطر فائقة الجودة
    setTimeout(() => {
      if (spinner) spinner.classList.add('hidden');
      if (currentLesson) {
        const freshDataUrl = createInfographicDataUrl(currentLesson);
        const img = document.getElementById('modal-infographic-preview');
        if (img) img.src = freshDataUrl;
        saveInfographicToDB(currentLesson.id, freshDataUrl);
      }
      hideCooldownBanner();
    }, 600);
  }
}

// الاتصال بـ OpenAI API وتفعيل الـ Rate Limit عند 429 فقط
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
      const cooldownTime = Date.now() + (3 * 60 * 60 * 1000);
      localStorage.setItem('newway_ai_cooldown_until', cooldownTime);
      showCooldownBanner(cooldownTime);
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

// تنظيف الـ Cooldown التجريبي السابق لضمان إزالة الرسالة نهائياً للمستخدم
if (localStorage.getItem('newway_cooldown_purged_v4') !== 'true') {
  localStorage.removeItem('newway_ai_cooldown_until');
  localStorage.setItem('newway_cooldown_purged_v4', 'true');
}

// فحص وإظهار الـ Cooldown Timer فقط عند وجود حد حقيقي (مثل خطأ 429 من OpenAI)
function checkCooldownState() {
  const cooldownUntil = parseInt(localStorage.getItem('newway_ai_cooldown_until') || '0');
  if (cooldownUntil > Date.now()) {
    showCooldownBanner(cooldownUntil);
  } else {
    hideCooldownBanner();
    localStorage.removeItem('newway_ai_cooldown_until');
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
    const req = indexedDB.open('NewWayInfographicsDB_v5', 1);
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

// توليد إنفوجراف تعليمي مطابق لكشكول ChatGPT المدرسي المسطر (1024x1180) بدون حشو
function createInfographicDataUrl(lesson) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1180;
  const ctx = canvas.getContext('2d');

  // 1. ورقة الكشكول بلون عاجي طبيعي تغطي كامل اللوحة
  ctx.fillStyle = '#faf8f4';
  ctx.fillRect(0, 0, 1024, 1180);

  // 2. أسطر الكشكول الأفقية الزرقاء
  ctx.strokeStyle = 'rgba(191, 219, 254, 0.65)';
  ctx.lineWidth = 1.6;
  for (let y = 130; y < 1140; y += 34) {
    ctx.beginPath();
    ctx.moveTo(30, y);
    ctx.lineTo(994, y);
    ctx.stroke();
  }

  // 3. خط الهامش الرأسي الوردي للكشكول
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(880, 20);
  ctx.lineTo(880, 1150);
  ctx.stroke();

  // 4. ثقوب وسلك التجليد المعدني على الحافة
  for (let hy = 60; hy < 1140; hy += 68) {
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(35, hy, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(25, hy, 22, 10, -0.2, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 5. الترويسة العليا للكشكول باتجاه RTL سليم
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 25px Cairo, sans-serif';
  ctx.fillText('\u200Fكورس إتقان اللغة الإنجليزية - New Way Academy', 860, 65);

  ctx.fillStyle = '#475569';
  ctx.font = '18px Cairo, sans-serif';
  ctx.fillText('\u200Fدفتر تلخيص المذاكرة الذكية', 860, 95);

  // 6. عنوان الدرس مع تظليل الماركر الفسفوري الواقعي
  const titleY = 160;
  ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
  ctx.fillRect(60, titleY - 32, 800, 44);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 25px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.direction = 'rtl';
  ctx.fillText('\u200F' + lesson.title, 460, titleY);

  // 7. ورقة الملاحظات اللاصقة (Post-it Note) الصفراء
  const noteX = 70;
  const noteY = 205;
  const noteW = 790;
  const noteH = 135;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.fillRect(noteX + 4, noteY + 4, noteW, noteH);

  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(noteX, noteY, noteW, noteH);

  // شريط لاصق أعلى الورقة
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.fillRect(noteX + (noteW / 2) - 50, noteY - 10, 100, 22);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#b45309';
  ctx.font = 'bold 22px Cairo, sans-serif';
  ctx.fillText('\u200F📌 القاعدة الذهبية لهذا الدرس - Golden Rule', noteX + noteW - 20, noteY + 36);

  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 20px Cairo, sans-serif';
  wrapTextRight(ctx, '\u200F' + lesson.desc, noteX + noteW - 20, noteY + 75, noteW - 40, 30);

  // 8. قسم الملاحظات والقواعد بحبر القلم الجاف الأزرق
  let curY = noteY + noteH + 45;
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#1d4ed8';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.fillText('\u200F✍️ أهم القواعد والشرح الأساسي', 860, curY);

  curY += 38;
  lesson.notes.forEach((note) => {
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(855, curY - 7, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = '21px Cairo, sans-serif';
    wrapTextRight(ctx, '\u200F' + note, 840, curY, 770, 34);
    curY += 56;
  });

  // 9. جدول الكلمات والمفردات بتصميم الكشكول الملون
  curY += 15;
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#047857';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.fillText('\u200F📖 جدول الكلمات والمفردات - Key Vocabulary', 860, curY);

  curY += 32;
  const tableX = 70;
  const tableW = 790;
  
  ctx.fillStyle = '#dcfce7';
  ctx.fillRect(tableX, curY, tableW, 44);
  ctx.strokeStyle = '#86efac';
  ctx.lineWidth = 2;
  ctx.strokeRect(tableX, curY, tableW, 44);

  ctx.fillStyle = '#166534';
  ctx.font = 'bold 20px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.direction = 'ltr';
  ctx.fillText('English Expression', tableX + (tableW * 0.3), curY + 28);
  ctx.direction = 'rtl';
  ctx.fillText('\u200Fالمعنى باللغة العربية', tableX + (tableW * 0.75), curY + 28);

  curY += 44;
  lesson.vocab.forEach((item, i) => {
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#f8fafc';
    ctx.fillRect(tableX, curY, tableW, 46);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.strokeRect(tableX, curY, tableW, 46);

    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 20px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.direction = 'ltr';
    ctx.fillText(item.en, tableX + (tableW * 0.3), curY + 30);

    ctx.fillStyle = '#1e293b';
    ctx.font = '19px Cairo, sans-serif';
    ctx.direction = 'rtl';
    ctx.fillText('\u200F' + item.ar, tableX + (tableW * 0.75), curY + 30);

    curY += 46;
  });

  // 10. توقيع الأستاذ عادل طاهر في نهاية الكشكول بدون حشو
  curY += 50;
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 25px Cairo, sans-serif';
  ctx.fillText('\u200Fمع تحيات الأستاذ/ عادل طاهر ✍️', 460, curY);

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
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  const words = text.split(' ');
  let line = '';
  for (let n = 0; n < words.length; n++) {
    const testLine = line + (line ? ' ' : '') + words[n];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n];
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


