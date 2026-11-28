// بيانات دروس أكاديمية نيو واي - مستر عادل طاهر
const LESSONS = [
  {
    id: 1,
    title: "أسرار زمن المضارع البسيط في 15 دقيقة | Present Simple",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "W98pZ_5-7uY",
    duration: "15:20",
    desc: "شرح مبسط وشامل لأهم زمن في اللغة الإنجليزية: تكوينه، استخداماته الحقيقية، والفرق بين العادات والحقائق.",
    notes: [
      "التكوين: الفاعل المفرد يأخذ (He, She, It + Verb-s)، والجمع (I, We, They, You + Base Verb).",
      "الاستخدام: التعبير عن العادات اليومية (Habits) والحقائق الثابتة (Facts).",
      "الكلمات الدالة: Always (دائماً), Usually (عادةً), Often (غالباً), Sometimes (أحياناً)."
    ],
    vocab: [
      { en: "Habitual action", ar: "حدث أو عادة متكررة" },
      { en: "Universal truth", ar: "حقيقة علمية ثابتة" },
      { en: "Daily routine", ar: "الروتين اليومي" }
    ]
  },
  {
    id: 2,
    title: "كيف تنطق مثل المتحدث الأصلي؟ أسرار الربط الصوتي | Connected Speech",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "n0QG3c3sPjE",
    duration: "12:45",
    desc: "تعلم كيف يدمج المتحدثون الأصليون الكلمات معاً، ولماذا لا تفهم الأفلام بدون ترجمة وكيف تتغلب على هذه المشكلة.",
    notes: [
      "الوصل الصوتي (Linking): عند انتهاء كلمة بصامت وبدء التالية بمتحرك يتم دمجهما ككلمة واحدة.",
      "إسقاط الأصوات (Elision): مثل إسقاط حرف t في عبارة Next door لتصبح Nex-door.",
      "اختصارات الكلام السريع: Going to = Gonna, Want to = Wanna."
    ],
    vocab: [
      { en: "Connected Speech", ar: "الكلام المتصل / الربط الصوتي" },
      { en: "Native Speaker", ar: "المتحدث الأصلي باللغة" },
      { en: "Fluency", ar: "الطلاقة في الحديث" }
    ]
  },
  {
    id: 3,
    title: "أشهر 10 تعبيرات عامية شائعة في الشارع والأفلام | American Slang",
    category: "slang",
    categoryLabel: "مصطلحات وعامية",
    youtubeId: "7qJ3vj7iWjU",
    duration: "10:30",
    desc: "تعبيرات ومصطلحات لا تدرس في الكتب المدرسية ولكن يستخدمها الجميع في الحياة اليومية والدراما.",
    notes: [
      "Piece of cake = شيء سهل جداً للغاية (أسهل مما تتخيل).",
      "Hit the books = البدء في المذاكرة والاجتهاد.",
      "Under the weather = أشعر بوعكة صحية طفيفة أو إرهاق."
    ],
    vocab: [
      { en: "Slang", ar: "اللغة العامية الدارجة" },
      { en: "Idiom", ar: "تعبير اصطلاحي مجازي" },
      { en: "Catch you later", ar: "أراك لاحقاً / سلام" }
    ]
  },
  {
    id: 4,
    title: "كيف تبدأ من الصفر؟ تكوين الجملة الإنجليزية البسيطة",
    category: "beginners",
    categoryLabel: "للمبتدئين من الصفر",
    youtubeId: "W98pZ_5-7uY",
    duration: "18:10",
    desc: "القاعدة الذهبية لتكوين أي جملة إنجليزية بدون تردد أو أخطاء شائعة (الفاعل + الفعل + المفعول).",
    notes: [
      "الترتيب الثابت: في الإنجليزية نبدأ دائماً بالفاعل (Subject) ثم الفعل (Verb).",
      "الضمائر الأساسية: I (أنا), He (هو), She (هي), It (هو/هي لغير العاقل).",
      "لا يوجد جملة بدون فعل في اللغة الإنجليزية على عكس اللغة العربية."
    ],
    vocab: [
      { en: "Subject", ar: "الفاعل في الجملة" },
      { en: "Predicate", ar: "الخبر أو تتمة الجملة" },
      { en: "Sentence Structure", ar: "بناء وتركيب الجملة" }
    ]
  },
  {
    id: 5,
    title: "الفرق الجوهري بين Present Perfect و Past Simple | الماضي والمضارع التام",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "n0QG3c3sPjE",
    duration: "16:40",
    desc: "التفرقة الحاسمة بين الماضي المنتهي وأثر الحدث المستمر حتى الحاضر بأسلوب لن تنساه أبداً.",
    notes: [
      "الماضي البسيط (Past Simple): حدث بدأ وانتهى في وقت محدد بالماضي (Yesterday, ago).",
      "المضارع التام (Present Perfect): حدث في الماضي وله أثر واضح في الحاضر أو خبرة حياتية.",
      "كلمات السر: Since (منذ بداية المدة), For (لمدة إجمالية), Already (بالفعل)."
    ],
    vocab: [
      { en: "Past experience", ar: "خبرة أو تجربة سابقة" },
      { en: "Result in present", ar: "نتيجة حاضرة الآن" },
      { en: "Time marker", ar: "ظرف أو دلالة زمنية" }
    ]
  },
  {
    id: 6,
    title: "أقوى 20 جملة محادثة تحتاجها في السفر والمطار | Airport English",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "7qJ3vj7iWjU",
    duration: "14:15",
    desc: "الجمل الأكثر استخداماً عند حجز التذاكر، ختم الجوازات، والتعامل مع ضباط المطار وموظفي الفنادق.",
    notes: [
      "عند الجوازات: Purpose of your visit? (ما هو غرض زيارتك؟)",
      "عند الأمتعة: Where can I collect my baggage? (أين أستلم أمتعتي؟)",
      "في الطائرة: Could I have a window seat? (هل يمكنني الحصول على مقعد بجوار النافذة؟)"
    ],
    vocab: [
      { en: "Boarding pass", ar: "بطاقة صعود الطائرة" },
      { en: "Customs declaration", ar: "الإقرار الجمركي" },
      { en: "Transit passenger", ar: "مسافر ترانزيت / عبور" }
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
        <img src="https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg" alt="${lesson.title}" loading="lazy" class="card-thumb">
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
          <span class="btn-preview"><i class="fa-solid fa-eye"></i> عرض الدرس والملخص</span>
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

// تطبيق الفلتر والبحث معاً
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
  const desc = document.getElementById('modal-desc');
  const notesContainer = document.getElementById('modal-notes-list');
  const vocabContainer = document.getElementById('modal-vocab-table');

  iframe.src = `https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1&rel=0`;
  title.textContent = lesson.title;
  category.textContent = lesson.categoryLabel;
  desc.textContent = lesson.desc;

  // عرض الملاحظات الذهبية
  notesContainer.innerHTML = lesson.notes.map(note => `
    <li><i class="fa-solid fa-check-circle"></i> <span>${note}</span></li>
  `).join('');

  // عرض جدول الكلمات
  vocabContainer.innerHTML = lesson.vocab.map(item => `
    <tr>
      <td class="en-cell" dir="ltr"><strong>${item.en}</strong></td>
      <td class="ar-cell">${item.ar}</td>
    </tr>
  `).join('');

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

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (currentLesson) {
        generateAndDownloadInfographic(currentLesson);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLessonModal();
  });
}

// توليد وتحميل الإنفوجراف الذكي عالي الدقة (HTML5 Canvas)
function generateAndDownloadInfographic(lesson) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');

  // الخلفية الداكنة الفاخرة
  const grad = ctx.createLinearGradient(0, 0, 0, 1500);
  grad.addColorStop(0, '#090d16');
  grad.addColorStop(0.5, '#0f172a');
  grad.addColorStop(1, '#060911');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 1500);

  // إطار تزييني خارجي
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 8;
  ctx.strokeRect(30, 30, 1140, 1440);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(45, 45, 1110, 1410);

  // الترويسة العليا: اسم الأكاديمية والمدرس
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 36px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('عادل طاهر - New Way Academy', 600, 110);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '24px Cairo, sans-serif';
  ctx.fillText('ملخص وإنفوجراف الدرس التعليمي الشامل', 600, 160);

  // خط فاصل ذهبي
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(200, 190);
  ctx.lineTo(1000, 190);
  ctx.stroke();

  // عنوان الدرس
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px Cairo, sans-serif';
  wrapText(ctx, lesson.title, 600, 260, 1000, 52);

  // قسم الملاحظات الذهبية
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 32px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📌 أهم القواعد والملاحظات الذهبية:', 1080, 420);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '26px Cairo, sans-serif';
  let curY = 480;
  lesson.notes.forEach((note, idx) => {
    const noteText = `${idx + 1}. ${note}`;
    wrapTextRight(ctx, noteText, 1080, curY, 960, 40);
    curY += 90;
  });

  // خط فاصل للجدول
  curY += 30;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  ctx.moveTo(100, curY);
  ctx.lineTo(1100, curY);
  ctx.stroke();

  // قسم المفردات والمصطلحات
  curY += 60;
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 32px Cairo, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('📖 أهم الكلمات والتعبيرات (Vocabulary):', 1080, curY);

  curY += 60;
  // رسم ترويسة الجدول
  ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
  ctx.fillRect(100, curY, 1000, 55);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('English Term', 350, curY + 36);
  ctx.fillText('المعنى باللغة العربية', 850, curY + 36);

  curY += 55;
  lesson.vocab.forEach((v, i) => {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(15, 23, 42, 0.6)' : 'rgba(30, 41, 59, 0.4)';
    ctx.fillRect(100, curY, 1000, 55);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(v.en, 350, curY + 36);

    ctx.fillStyle = '#ffffff';
    ctx.font = '22px Cairo, sans-serif';
    ctx.fillText(v.ar, 850, curY + 36);

    curY += 55;
  });

  // التذييل السفلي
  ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
  ctx.font = 'bold 24px Cairo, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('قناة عادل طاهر | New Way Academy على يوتيوب - تعلم بطريقة مبسطة', 600, 1420);

  // حفظ وتنزيل الصورة
  const link = document.createElement('a');
  link.download = `NewWay-${lesson.title.replace(/[^a-zA-Z0-9أ-ي]/g, '_').substring(0, 35)}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// دوال مساعدة لالتفاف النص في Canvas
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

// تسجيل الـ Service Worker للـ PWA
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('New Way Service Worker Active!'))
        .catch(err => console.error('SW Error:', err));
    });
  }
}
