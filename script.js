// =========================================================
// بيانات قوائم التشغيل الرئيسية (Playlists) لقناة مستر عادل طاهر
// =========================================================
const DEFAULT_PLAYLISTS = [
  {
    id: "grammar",
    title: "كورس القواعد الشامل (Comprehensive English Grammar)",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    icon: "fa-book-open",
    badge: "كورس متكامل",
    desc: "شرح شامل ومبسط لأهم قواعد اللغة الإنجليزية، أزمنة الأفعال، وأفعال اللوم والاحتمالية مع أمثلة عملية وتمارين من الحياة اليومية.",
    coverYoutubeId: "MM70RtCh-dk",
    playlistUrl: "https://www.youtube.com/@-newwayacademy4621/playlists"
  },
  {
    id: "pronunciation",
    title: "أسرار النطق والمحادثة اليومية (Speaking & Pronunciation)",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    icon: "fa-comments",
    badge: "تحدث بطلاقة",
    desc: "سلسلة الجمل والمحادثات الأكثر استخداماً، تدريبات النطق الصوتي الصحيح، واكتساب الطلاقة وكسر حاجز الخوف من التحدث.",
    coverYoutubeId: "NfMaHAmCnpI",
    playlistUrl: "https://www.youtube.com/@-newwayacademy4621/playlists"
  },
  {
    id: "slang",
    title: "الإنجليزية من السينما والأفلام الأمريكية (Slang & Movies)",
    category: "slang",
    categoryLabel: "مصطلحات وعامية",
    icon: "fa-film",
    badge: "مصطلحات دارجة",
    desc: "تعبيرات يومية، ومصطلحات عامية أمريكية دارجة، وكيف تفهم المتحدثين الأصليين من مقاطع الأفلام والمواقف الواقعية.",
    coverYoutubeId: "DvrDE48CoP0",
    playlistUrl: "https://www.youtube.com/@-newwayacademy4621/playlists"
  },
  {
    id: "vocabulary",
    title: "الفروق اللغوية والمفردات الدقيقة (Vocabulary & Confusing Words)",
    category: "vocabulary",
    categoryLabel: "مفردات وفروق",
    icon: "fa-spell-check",
    badge: "ثروة لغوية",
    desc: "توضيح الفروق الدقيقة بين الكلمات المربكة في اللغة الإنجليزية، واستخدام كل تعبير في سياقه الصحيح بدقة وسهولة.",
    coverYoutubeId: "U3VwXzXy0xM",
    playlistUrl: "https://www.youtube.com/@-newwayacademy4621/playlists"
  }
];

// =========================================================
// بيانات الفيديوهات الأساسية للقناة (Default Lessons)
// =========================================================
const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "1- ما الفرق بين Should have - Could have - Would have ؟",
    playlistId: "grammar",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "MM70RtCh-dk",
    duration: "11:25",
    desc: "شرح الفروق الجوهرية الدقيقة بين أفعال اللوم والتمني والاحتمالية في الماضي بأسلوب شيق ومبسط مع الأمثلة العملية."
  },
  {
    id: 2,
    title: "11- تعلم من الافلام - Movies (الحلقة 11)",
    playlistId: "slang",
    category: "slang",
    categoryLabel: "مصطلحات وعامية",
    youtubeId: "DvrDE48CoP0",
    duration: "08:45",
    desc: "أقوى التعبيرات اليومية والجمل الدارجة المستخدمة في السينما الأمريكية مع النطق الصحيح وسرعة الكلام الطبيعية."
  },
  {
    id: 3,
    title: "3- أهم ادوات النفى فى اللغة الانجليزية (Dis- Un -Im - In)",
    playlistId: "grammar",
    category: "grammar",
    categoryLabel: "قواعد مبسطة",
    youtubeId: "9qDpk9ufziE",
    duration: "09:15",
    desc: "قواعد البادئات السلبية (Prefixes) وكيف تحول الكلمات إلى أضدادها بدقة وسهولة دون حفظ عشوائي."
  },
  {
    id: 4,
    title: "ما الفرق بين Fast و Quick فى اللغة الإنجليزية ؟",
    playlistId: "vocabulary",
    category: "vocabulary",
    categoryLabel: "مفردات وفروق",
    youtubeId: "U3VwXzXy0xM",
    duration: "07:30",
    desc: "الفرق الدقيق بين كلمتي السرعة Fast و Quick ومتى نستخدم كل منهما في السياق الصحيح لتجنب الأخطاء الشائعة."
  },
  {
    id: 5,
    title: "1- أهم الجمل اليومية فى اللغة الانجليزية ( الحلقة 1 )",
    playlistId: "pronunciation",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "NfMaHAmCnpI",
    duration: "10:05",
    desc: "الجمل الأكثر تكراراً في الحياة اليومية لتتحدث بثقة وتلقائية بدون تردد في مختلف المواقف الحياتية."
  },
  {
    id: 6,
    title: "2- أهم الجمل اليومية فى اللغة الانجليزية ( الحلقة 2 )",
    playlistId: "pronunciation",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "5Epky3Lrc6o",
    duration: "11:40",
    desc: "المجموعة الثانية من أقوى الجمل التفاعلية والمحادثات اليومية لكسر حاجز الخوف والحديث بطلاقة."
  }
];

// =========================================================
// إدارة الدروس المضافة محلياً بواسطة أدمن الموقع مستر عادل
// =========================================================
function getStoredCustomLessons() {
  try {
    const raw = localStorage.getItem('newway_custom_lessons');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading custom lessons:', e);
    return [];
  }
}

function saveCustomLessons(lessons) {
  try {
    localStorage.setItem('newway_custom_lessons', JSON.stringify(lessons));
  } catch (e) {
    console.error('Error saving custom lessons:', e);
  }
}

// دمج الدروس الأساسية مع الدروس المضافة من الأدمن
function getAllLessons() {
  const custom = getStoredCustomLessons();
  return [...custom, ...DEFAULT_LESSONS];
}

// =========================================================
// الحالة العامة للتطبيق (State)
// =========================================================
let currentCategory = 'all';
let currentSearchQuery = '';
let showAllLessonsInView = false;
let currentPlayingLesson = null;

// عناصر الواجهة الأساسية
const lessonsGrid = document.getElementById('lessons-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const loadMoreContainer = document.getElementById('load-more-container');
const loadMoreBtn = document.getElementById('load-more-lessons-btn');
const sectionStatusTitle = document.getElementById('section-status-title');
const sectionStatusDesc = document.getElementById('section-status-desc');
const backToPlaylistsBtn = document.getElementById('back-to-playlists-btn');

// عناصر المشغل (Modal)
const lessonModal = document.getElementById('lesson-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalTitle = document.getElementById('modal-title');
const modalIframe = document.getElementById('modal-iframe');
const modalCategory = document.getElementById('modal-category');
const modalPlaylistBadge = document.getElementById('modal-playlist-badge');
const modalDesc = document.getElementById('modal-desc');
const modalYoutubeLink = document.getElementById('modal-youtube-link');
const modalChannelPlaylistLink = document.getElementById('modal-channel-playlist-link');

// عناصر لوحة الإدارة لمستر عادل (Admin Modal)
const adminModal = document.getElementById('admin-modal');
const openAdminBtn = document.getElementById('open-admin-btn');
const closeAdminBtn = document.getElementById('close-admin-btn');
const adminVideoUrl = document.getElementById('admin-video-url');
const adminVideoTitle = document.getElementById('admin-video-title');
const adminVideoCategory = document.getElementById('admin-video-category');
const adminVideoDuration = document.getElementById('admin-video-duration');
const adminVideoDesc = document.getElementById('admin-video-desc');
const adminSubmitBtn = document.getElementById('admin-submit-btn');
const adminExportBtn = document.getElementById('admin-export-btn');
const adminThumbPreviewBox = document.getElementById('admin-thumb-preview-box');
const adminThumbImg = document.getElementById('admin-thumb-img');
const adminPreviewId = document.getElementById('admin-preview-id');
const adminCustomList = document.getElementById('admin-custom-list');
const adminCustomCount = document.getElementById('admin-custom-count');

// زر تبديل الوضع الليلي / النهاري
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// =========================================================
// استخراج معرّف يوتيوب بدقة من مختلف صيغ الروابط
// =========================================================
function extractYouTubeId(url) {
  if (!url) return null;
  const cleanUrl = url.trim();
  // إذا كان المستخدم أدخل المعرّف مباشرة (11 حرف)
  if (/^[a-zA-Z0-9_-]{11}$/.test(cleanUrl)) {
    return cleanUrl;
  }
  // استخراج المعرّف من روابط watch, youtu.be, shorts, embed
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=|shorts\/)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = cleanUrl.match(regExp);
  return match ? match[1] : null;
}

// الحصول على رابط أفضل صورة مصغرة
function getYouTubeThumb(youtubeId) {
  return `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
}

// =========================================================
// دوال العرض (Rendering)
// =========================================================

// حساب عدد الفيديوهات في كل قائمة تشغيل
function getCategoryCount(catId) {
  const all = getAllLessons();
  return all.filter(l => l.category === catId).length;
}

// الحصول على أول فيديو في قائمة تشغيل ليكون الغلاف
function getFirstVideoOfCategory(catId) {
  const all = getAllLessons();
  return all.find(l => l.category === catId) || null;
}

// عرض قوائم التشغيل (Playlists) عندما يكون التبويب في "الكل (All)"
function renderPlaylists(playlistsToRender) {
  lessonsGrid.innerHTML = '';
  loadMoreContainer.style.display = 'none';

  if (playlistsToRender.length === 0) {
    lessonsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--primary);"></i>
        <p style="font-size: 1.1rem; font-weight: 700;">لا توجد قوائم تشغيل مطابقة لبحثك</p>
      </div>
    `;
    return;
  }

  playlistsToRender.forEach(pl => {
    const videoCount = getCategoryCount(pl.category);
    const firstVideo = getFirstVideoOfCategory(pl.category);
    const coverId = firstVideo ? firstVideo.youtubeId : pl.coverYoutubeId;
    const thumbUrl = getYouTubeThumb(coverId);

    const card = document.createElement('article');
    card.className = 'playlist-card';
    card.setAttribute('role', 'article');
    card.innerHTML = `
      <div class="playlist-thumb-wrapper">
        <img src="${thumbUrl}" alt="${pl.title}" class="playlist-thumb" loading="lazy" width="480" height="270">
        <div class="playlist-badge-tag">
          <i class="fa-solid fa-list-ul"></i>
          <span>${videoCount} دروس • ${pl.badge}</span>
        </div>
        <div class="playlist-play-overlay">
          <div class="playlist-play-icon" title="استعراض السلسلة">
            <i class="fa-solid fa-play"></i>
          </div>
        </div>
      </div>
      <div class="playlist-content">
        <h3 class="playlist-title">${pl.title}</h3>
        <p class="playlist-desc">${pl.desc}</p>
        <div class="playlist-actions-row">
          <button type="button" class="btn-open-playlist" data-category="${pl.category}">
            <i class="fa-solid fa-folder-open"></i>
            <span>استعراض دروس القائمة (${videoCount})</span>
          </button>
          ${firstVideo ? `
            <button type="button" class="btn-play-first" data-video-id="${firstVideo.id}" title="تشغيل أول درس">
              <i class="fa-solid fa-play"></i> تشغيل
            </button>
          ` : ''}
        </div>
      </div>
    `;

    // الضغط على زر استعراض القائمة
    card.querySelector('.btn-open-playlist').addEventListener('click', (e) => {
      e.stopPropagation();
      switchCategory(pl.category);
    });

    // الضغط على زر تشغيل أول درس
    const playFirstBtn = card.querySelector('.btn-play-first');
    if (playFirstBtn && firstVideo) {
      playFirstBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openVideoModal(firstVideo);
      });
    }

    // الضغط على البطاقة ككل يفتح قائمة التشغيل
    card.addEventListener('click', () => {
      switchCategory(pl.category);
    });

    lessonsGrid.appendChild(card);
  });
}

// عرض الفيديوهات المنتقاة عند اختيار قسم محدد
function renderLessons(lessonsToRender) {
  lessonsGrid.innerHTML = '';

  if (lessonsToRender.length === 0) {
    lessonsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-film" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--primary);"></i>
        <p style="font-size: 1.1rem; font-weight: 700;">لا توجد فيديوهات مطابقة للبحث في هذا القسم</p>
      </div>
    `;
    loadMoreContainer.style.display = 'none';
    return;
  }

  // عرض أول 3 دروس افتراضياً مع إمكانية التوسيع
  const limit = showAllLessonsInView ? lessonsToRender.length : 3;
  const visibleLessons = lessonsToRender.slice(0, limit);

  visibleLessons.forEach(lesson => {
    const thumbUrl = getYouTubeThumb(lesson.youtubeId);

    const card = document.createElement('article');
    card.className = 'lesson-card';
    card.setAttribute('role', 'article');
    card.innerHTML = `
      <div class="card-thumb-wrapper">
        <img src="${thumbUrl}" alt="${lesson.title}" class="card-thumb" loading="lazy" width="480" height="270">
        <span class="card-duration">${lesson.duration || 'فيديو'}</span>
        <div class="play-overlay">
          <i class="fa-solid fa-circle-play"></i>
        </div>
      </div>
      <div class="card-content">
        <div class="card-badge-row">
          <span class="card-badge badge-${lesson.category}">${lesson.categoryLabel}</span>
        </div>
        <h3 class="card-title">${lesson.title}</h3>
        <p class="card-desc">${lesson.desc || 'درس مميز من أكاديمية New Way لتعليم الإنجليزية'}</p>
        <div class="card-footer">
          <span class="btn-preview"><i class="fa-solid fa-play"></i> مشاهدة الدرس</span>
          <span style="font-size: 0.78rem; color: var(--primary); font-weight: 700;">تشغيل فوري</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      openVideoModal(lesson);
    });

    lessonsGrid.appendChild(card);
  });

  // التحكم بظهور زر "لمشاهدة باقي الدروس"
  if (lessonsToRender.length > 3 && !showAllLessonsInView) {
    loadMoreContainer.style.display = 'flex';
  } else {
    loadMoreContainer.style.display = 'none';
  }
}

// تحديث الواجهة الرئيسية بناء على الحالة الحالية
function updateMainView() {
  const allLessons = getAllLessons();

  if (currentCategory === 'all') {
    // تحديث ترويسة الحالة
    sectionStatusTitle.innerHTML = `<i class="fa-solid fa-list-check"></i> قوائم التشغيل الرئيسية في القناة (${DEFAULT_PLAYLISTS.length} سلاسل)`;
    sectionStatusDesc.textContent = 'تصفح السلاسل التعليمية المنظمة كقوائم تشغيل، أو اختر قسماً محدداً من الأعلى لعرض فيديوهاته المنفردة';
    backToPlaylistsBtn.classList.add('hidden');

    let filteredPlaylists = DEFAULT_PLAYLISTS;
    if (currentSearchQuery) {
      const q = currentSearchQuery.toLowerCase();
      filteredPlaylists = DEFAULT_PLAYLISTS.filter(p => 
        p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      );

      // إذا لم يجد تطابقاً في أسماء القوائم، يبحث في الفيديوهات مباشرة ويعرضها
      if (filteredPlaylists.length === 0) {
        const matchingVideos = allLessons.filter(l => 
          l.title.toLowerCase().includes(q) || (l.desc && l.desc.toLowerCase().includes(q))
        );
        sectionStatusTitle.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> نتائج البحث عن: "${currentSearchQuery}" (${matchingVideos.length} فيديو)`;
        sectionStatusDesc.textContent = 'الفيديوهات المطابقة لكلمة البحث في مختلف قوائم التشغيل';
        renderLessons(matchingVideos);
        return;
      }
    }

    renderPlaylists(filteredPlaylists);

  } else {
    // نحن في قسم منتقى (مثل قواعد مبسطة، نطق، إلخ)
    const activePl = DEFAULT_PLAYLISTS.find(p => p.category === currentCategory);
    const catName = activePl ? activePl.categoryLabel : currentCategory;

    let categoryLessons = allLessons.filter(l => l.category === currentCategory);
    if (currentSearchQuery) {
      const q = currentSearchQuery.toLowerCase();
      categoryLessons = categoryLessons.filter(l => 
        l.title.toLowerCase().includes(q) || (l.desc && l.desc.toLowerCase().includes(q))
      );
    }

    sectionStatusTitle.innerHTML = `<i class="fa-solid fa-film"></i> الفيديوهات المنتقاة: قسم ${catName} (${categoryLessons.length} فيديو)`;
    sectionStatusDesc.textContent = activePl ? activePl.desc : 'فيديوهات مختارة من هذا القسم لتسهيل التعلم';
    backToPlaylistsBtn.classList.remove('hidden');

    renderLessons(categoryLessons);
  }
}

// التبديل بين التصنيفات
function switchCategory(cat) {
  currentCategory = cat;
  showAllLessonsInView = false; // إعادة ضبط التوسيع

  filterBtns.forEach(btn => {
    if (btn.dataset.category === cat) {
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    }
  });

  updateMainView();
}

// =========================================================
// المشغل السريع (Video Modal) - تشغيل فوري بدون أي تشتيت
// =========================================================
function openVideoModal(lesson) {
  currentPlayingLesson = lesson;

  // إعداد بيانات الدرس
  modalTitle.textContent = lesson.title;
  modalCategory.textContent = lesson.categoryLabel || 'درس إنجليزي';
  modalCategory.className = `card-badge badge-${lesson.category}`;

  const pl = DEFAULT_PLAYLISTS.find(p => p.category === lesson.category);
  if (pl) {
    modalPlaylistBadge.textContent = pl.title.split('(')[0].trim();
    modalPlaylistBadge.style.display = 'inline-block';
  } else {
    modalPlaylistBadge.style.display = 'none';
  }

  modalDesc.textContent = lesson.desc || 'شرح مبسط وتطبيقي من الأستاذ عادل طاهر لإتقان المحادثة والقواعد باللغة الإنجليزية.';

  // رابط الفيديو المباشر على يوتيوب
  modalYoutubeLink.href = `https://www.youtube.com/watch?v=${lesson.youtubeId}`;

  // رابط قائمة التشغيل الكاملة على يوتيوب
  if (pl && pl.playlistUrl) {
    modalChannelPlaylistLink.href = pl.playlistUrl;
    modalChannelPlaylistLink.style.display = 'inline-flex';
  } else {
    modalChannelPlaylistLink.style.display = 'none';
  }

  // تشغيل الفيديو فوراً بمجرد الفتح (Autoplay)
  modalIframe.src = `https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  // إظهار النافذة وقفل التمرير
  lessonModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  // إيقاف تشغيل الفيديو فوراً
  modalIframe.src = '';
  currentPlayingLesson = null;
  lessonModal.classList.remove('show');
  document.body.style.overflow = '';
}

// =========================================================
// لوحة تحكم أدمن الموقع مستر عادل (Admin Modal)
// =========================================================
function openAdminModal() {
  renderAdminCustomList();
  adminModal.classList.add('show');
  document.body.style.overflow = 'hidden';
  adminVideoUrl.focus();
}

function closeAdminModal() {
  adminModal.classList.remove('show');
  document.body.style.overflow = '';
}

// عرض قائمة الفيديوهات المضافة يدوياً في لوحة الإدارة
function renderAdminCustomList() {
  const custom = getStoredCustomLessons();
  adminCustomCount.textContent = custom.length;
  adminCustomList.innerHTML = '';

  if (custom.length === 0) {
    adminCustomList.innerHTML = `
      <p style="font-size: 0.85rem; color: var(--text-muted); text-align: center; padding: 12px;">
        لم تقم بإضافة فيديوهات يدوية بعد. كل فيديو تحفظه هنا سيظهر فوراً في هذه القائمة وفي الموقع!
      </p>
    `;
    return;
  }

  custom.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'custom-video-item';
    div.innerHTML = `
      <div class="custom-video-item-info">
        <img src="${getYouTubeThumb(item.youtubeId)}" alt="${item.title}" class="custom-video-thumb">
        <div style="min-width: 0;">
          <h5 class="custom-video-title">${item.title}</h5>
          <small style="color: var(--primary); font-size: 0.75rem;">${item.categoryLabel} • ${item.duration || 'فيديو'}</small>
        </div>
      </div>
      <button type="button" class="btn-delete-custom-video" data-index="${index}" title="حذف هذا الفيديو">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    `;

    div.querySelector('.btn-delete-custom-video').addEventListener('click', () => {
      if (confirm(`هل أنت متأكد من حذف الفيديو "${item.title}" من الموقع؟`)) {
        custom.splice(index, 1);
        saveCustomLessons(custom);
        renderAdminCustomList();
        updateMainView();
      }
    });

    adminCustomList.appendChild(div);
  });
}

// فحص رابط اليوتيوب وعرض المعاينة تلقائياً
adminVideoUrl.addEventListener('input', () => {
  const val = adminVideoUrl.value.trim();
  const id = extractYouTubeId(val);

  if (id) {
    adminThumbImg.src = getYouTubeThumb(id);
    adminPreviewId.textContent = `ID: ${id}`;
    adminThumbPreviewBox.classList.remove('hidden');
  } else {
    adminThumbPreviewBox.classList.add('hidden');
  }
});

// حفظ الفيديو الجديد وربطه بالموقع فوراً
adminSubmitBtn.addEventListener('click', () => {
  const urlVal = adminVideoUrl.value.trim();
  const titleVal = adminVideoTitle.value.trim();
  const catVal = adminVideoCategory.value;
  const durationVal = adminVideoDuration.value.trim() || 'فيديو';
  const descVal = adminVideoDesc.value.trim();

  const id = extractYouTubeId(urlVal);

  if (!id) {
    alert('يرجى لصق رابط فيديو يوتيوب صحيح أو كتابة معرف الفيديو (11 حرف)!');
    adminVideoUrl.focus();
    return;
  }

  if (!titleVal) {
    alert('يرجى كتابة عنوان واضح للفيديو يظهر للطلاب في الموقع!');
    adminVideoTitle.focus();
    return;
  }

  const pl = DEFAULT_PLAYLISTS.find(p => p.category === catVal);
  const catLabel = pl ? pl.categoryLabel : 'قواعد مبسطة';

  const newLesson = {
    id: Date.now(),
    title: titleVal,
    playlistId: catVal,
    category: catVal,
    categoryLabel: catLabel,
    youtubeId: id,
    duration: durationVal,
    desc: descVal || 'شرح جديد ومميز من الأستاذ عادل طاهر تم نشره على قناة New Way Academy.',
    dateAdded: new Date().toISOString().split('T')[0]
  };

  const custom = getStoredCustomLessons();
  custom.unshift(newLesson); // يوضع في بداية القائمة ليكون أول فيديو يظهر
  saveCustomLessons(custom);

  // تصفير الحقول
  adminVideoUrl.value = '';
  adminVideoTitle.value = '';
  adminVideoDuration.value = '';
  adminVideoDesc.value = '';
  adminThumbPreviewBox.classList.add('hidden');

  // تحديث القائمة والواجهة فوراً
  renderAdminCustomList();
  updateMainView();

  alert(`🎉 رائع يا مستر عادل! تم ربط وحفظ الفيديو "${titleVal}" بنجاح، وأصبح متاحاً للطلاب في الموقع الآن!`);
});

// زر نسخ بيانات JSON كاملة
adminExportBtn.addEventListener('click', () => {
  const all = getAllLessons();
  const jsonStr = JSON.stringify(all, null, 2);
  navigator.clipboard.writeText(jsonStr).then(() => {
    alert('تم نسخ كود بيانات الفيديوهات (JSON) بالكامل إلى الحافظة! يمكنك مشاركته أو حفظه في ملف الكود.');
  }).catch(() => {
    prompt('انسخ كود الـ JSON من المربع التالي:', jsonStr);
  });
});

// =========================================================
// إعداد الأحداث العامة (Event Listeners)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  // فلاتر التصنيفات
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchCategory(btn.dataset.category);
    });
  });

  // زر البحث الفوري
  searchInput.addEventListener('input', (e) => {
    currentSearchQuery = e.target.value.trim();
    updateMainView();
  });

  // زر العودة لقوائم التشغيل
  backToPlaylistsBtn.addEventListener('click', () => {
    switchCategory('all');
  });

  // زر مشاهدة باقي الدروس
  loadMoreBtn.addEventListener('click', () => {
    showAllLessonsInView = true;
    updateMainView();
  });

  // إغلاق المشغل
  closeModalBtn.addEventListener('click', closeVideoModal);

  // فتح وإغلاق لوحة الأدمن
  openAdminBtn.addEventListener('click', openAdminModal);
  closeAdminBtn.addEventListener('click', closeAdminModal);

  // إغلاق النوافذ عند الضغط على زر Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lessonModal.classList.contains('show')) closeVideoModal();
      if (adminModal.classList.contains('show')) closeAdminModal();
    }
  });

  // زر تبديل الوضع الليلي / النهاري
  initTheme();
  themeToggleBtn.addEventListener('click', toggleTheme);

  // التهيئة الأولية لعرض قوائم التشغيل
  updateMainView();

  // التعامل مع الروابط المباشرة والـ Hash للأرشفة وسهولة الوصول
  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'admin') {
      openAdminModal();
    } else if (['grammar', 'pronunciation', 'slang', 'vocabulary'].includes(hash)) {
      switchCategory(hash);
    } else if (hash === 'all' || hash === 'courses') {
      switchCategory('all');
    }
  }

  window.addEventListener('hashchange', handleHash);
  handleHash();

  // تسجيل الـ Service Worker لتسريع التصفح والأوفلاين
  registerServiceWorker();
});

// =========================================================
// الوضع الليلي والنهاري (Theme Toggle)
// =========================================================
function initTheme() {
  const savedTheme = localStorage.getItem('newway_theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #f59e0b;"></i>';
  } else {
    document.body.classList.remove('light-theme');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle('light-theme');
  if (isLight) {
    localStorage.setItem('newway_theme', 'light');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #f59e0b;"></i>';
  } else {
    localStorage.setItem('newway_theme', 'dark');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

// =========================================================
// تسجيل عامل الخدمة (PWA & Service Worker)
// =========================================================
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('New Way Service Worker v12 Active!'))
        .catch(err => console.error('SW Error:', err));
    });
  }
}
