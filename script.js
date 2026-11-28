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
function openLessonModal(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;
  currentLesson = lesson;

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

  // توليد وعرض صورة الإنفوجراف في صندوق الإنفوجراف المخصص
  const infographicDataUrl = createInfographicDataUrl(lesson);
  if (infographicImg) {
    infographicImg.src = infographicDataUrl;
  }

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

// إغلاق النافذة
function closeLessonModal() {
  const modal = document.getElementById('lesson-modal');
  const iframe = document.getElementById('modal-iframe');
  if (modal) modal.classList.remove('show');
  if (iframe) iframe.src = '';
  document.body.style.overflow = 'auto';
  currentLesson = null;
}

function setupModalEvents() {
  const closeBtn = document.getElementById('close-modal-btn');
  const modal = document.getElementById('lesson-modal');
  const downloadBtn = document.getElementById('download-infographic-btn');

  if (closeBtn) closeBtn.addEventListener('click', closeLessonModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLessonModal();
    });
  }

  // زر تنزيل الإنفوجراف أسفل صورة الإنفوجراف
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (currentLesson) {
        const dataUrl = createInfographicDataUrl(currentLesson);
        const link = document.createElement('a');
        link.download = `Infographic-${currentLesson.title.replace(/[^a-zA-Z0-9أ-ي]/g, '_').substring(0, 35)}.png`;
        link.href = dataUrl;
        link.click();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLessonModal();
  });
}

// توليد إنفوجراف تعليمي فائق الجودة يشبه تصاميم ChatGPT والإنفوجراف الاحترافي
function createInfographicDataUrl(lesson) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1550;
  const ctx = canvas.getContext('2d');

  // الخلفية الداكنة المتدرجة
  const grad = ctx.createLinearGradient(0, 0, 0, 1550);
  grad.addColorStop(0, '#090d16');
  grad.addColorStop(0.4, '#0f172a');
  grad.addColorStop(1, '#060911');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 1550);

  // إطار تزييني ذهبي وسماوي
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, 1140, 1490);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, 1110, 1460);

  // ترويسة الأكاديمية
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 36px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('عادل طاهر | New Way Academy', 600, 110);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '22px Cairo, sans-serif';
  ctx.fillText('✨ إنفوجراف وملخص الدرس التعليمي الشامل ✨', 600, 160);

  // خط فاصل
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(180, 190);
  ctx.lineTo(1020, 190);
  ctx.stroke();

  // عنوان الدرس
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px Cairo, sans-serif';
  wrapText(ctx, lesson.title, 600, 255, 1020, 48);

  // قسم القواعد والملاحظات الذهبية
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 32px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📌 أهم القواعد والملاحظات الذهبية:', 1080, 410);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '26px Cairo, sans-serif';
  let curY = 470;
  lesson.notes.forEach((note, idx) => {
    const noteText = `${idx + 1}. ${note}`;
    wrapTextRight(ctx, noteText, 1080, curY, 960, 40);
    curY += 95;
  });

  // فاصل ديكوري
  curY += 20;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  ctx.moveTo(100, curY);
  ctx.lineTo(1100, curY);
  ctx.stroke();

  // قسم الكلمات والمصطلحات
  curY += 60;
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 32px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📖 أهم الكلمات والتعبيرات في الفيديو (Vocabulary):', 1080, curY);

  curY += 60;
  // رسم جدول الكلمات
  ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
  ctx.fillRect(100, curY, 1000, 55);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('English Term', 350, curY + 36);
  ctx.fillText('المعنى باللغة العربية', 850, curY + 36);

  curY += 55;
  lesson.vocab.forEach((v, i) => {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(15, 23, 42, 0.7)' : 'rgba(30, 41, 59, 0.5)';
    ctx.fillRect(100, curY, 1000, 60);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(v.en, 350, curY + 40);

    ctx.fillStyle = '#ffffff';
    ctx.font = '24px Cairo, sans-serif';
    ctx.fillText(v.ar, 850, curY + 40);

    curY += 60;
  });

  // التذييل السفلي
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 22px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('قناة عادل طاهر - تعلم اللغة الإنجليزية | New Way Academy على يوتيوب', 600, 1470);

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
