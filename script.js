// =========================================================
// بيانات قوائم التشغيل الحقيقية الـ 19 لقناة مستر عادل طاهر
// New Way Academy - https://www.youtube.com/@-newwayacademy4621/playlists
// =========================================================
const DEFAULT_PLAYLISTS = [
  {
    id: "PLBMDgAYW_t1Y",
    title: "أهم الجمل اليومية فى اللغة الانجليزية",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    channelVideoCount: 2,
    badge: "محادثات وجمل يومية",
    desc: "أهم الجمل التفاعلية والمحادثات اليومية الأكثر تكراراً للتحدث بتلقائية وطلاقة دون تردد في المواقف الحياتية.",
    coverYoutubeId: "5Epky3Lrc6o",
    playlistUrl: "https://www.youtube.com/playlist?list=PLBMDgAYW_t1Y"
  },
  {
    id: "PLSUfHvS7zv-E",
    title: "اسرار اللغة الانجليزية فى دقيقة",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    channelVideoCount: 3,
    badge: "كبسولات لغوية سريعة",
    desc: "شرح مكثف ودقيق لأسرار القواعد والكلمات المربكة في دقيقة واحدة بطريقة مبسطة وسريعة التذكر.",
    coverYoutubeId: "9qDpk9ufziE",
    playlistUrl: "https://www.youtube.com/playlist?list=PLSUfHvS7zv-E"
  },
  {
    id: "PLXqmWMaCBCM-KG7LYWjVFgYeG3eG4-gZw",
    title: "تعلم من الافلام - Movies",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    channelVideoCount: 12,
    badge: "12 حلقة سينمائية",
    desc: "تفكيك تعبيرات وجمل السينما الأمريكية ومحاكاة النطق الواقعي السريع للشخصيات والأفلام لكسر حاجز الاستماع.",
    coverYoutubeId: "1k75ZS6F8qU",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM-KG7LYWjVFgYeG3eG4-gZw"
  },
  {
    id: "PLXqmWMaCBCM9Ywy3CnIHjVNsWIJo-rPcC",
    title: "دليلك الشامل للتحدث بالإنجليزية كالمحترفين",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    channelVideoCount: 2,
    badge: "تحدث كالمحترفين",
    desc: "خطوات مدروسة لتطوير الطلاقة وثقة التحدث واختيار التعبيرات الاحترافية بأسلوب المتحدث الأصلي (Native Speaker).",
    coverYoutubeId: "wyoaqPjV_ns",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9Ywy3CnIHjVNsWIJo-rPcC"
  },
  {
    id: "PLXqmWMaCBCM8qAVDGR7jbyZ-e476c_iB5",
    title: "المحاكاة - Shadowing باللغة الانجليزية",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    channelVideoCount: 27,
    badge: "27 حلقة محاكاة صوتية",
    desc: "أقوى تقنية معتمدة عالمياً لتدريب اللسان الإنجليزي ومخارج الحروف عبر تقنية الترديد الصوتي الموازي والتسجيل.",
    coverYoutubeId: "Gwa4T7wC0qA",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM8qAVDGR7jbyZ-e476c_iB5"
  },
  {
    id: "PLXqmWMaCBCM9vGP5hW6I9W7ssGGt4bMRo",
    title: "كورس اللغة الانجليزية المجانى من Oxford",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    channelVideoCount: 7,
    badge: "7 دروس أكاديمية",
    desc: "شرح شامل ومتقن لمنهج جامعة أوكسفورد لتعلم الإنجليزية خطوة بخطوة مع التمارين التطبيقية والشرح العملي.",
    coverYoutubeId: "zB_4qoVN2Hc",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9vGP5hW6I9W7ssGGt4bMRo"
  },
  {
    id: "PLXqmWMaCBCM880EmwxdcxWwKpVHOOYU8g",
    title: "تعلم الكلمات فى جمل باللغة الانجليزية",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    channelVideoCount: 20,
    badge: "20 حلقة لبناء الثروة اللغوية",
    desc: "حفظ الكلمات والمصطلحات في سياق جمل حية وتجنب الحفظ المنفرد الجاف، لترسيخ المفردات واسترجاعها بسهولة.",
    coverYoutubeId: "MsU02jNQF3o",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM880EmwxdcxWwKpVHOOYU8g"
  },
  {
    id: "PLXqmWMaCBCM9iN9hHBgKP3ICpsKgKBIlj",
    title: "القصص القصيرة English Short Stories",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    channelVideoCount: 14,
    badge: "14 قصة تفاعلية شيقة",
    desc: "تطوير مهارة الاستماع والفهم من خلال حكايات وقصص إنجليزية مشوقة ومسجلة بنطق واضح يناسب كافة المستويات.",
    coverYoutubeId: "O8eg6ctw_GY",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9iN9hHBgKP3ICpsKgKBIlj"
  },
  {
    id: "PLXqmWMaCBCM_TxfAoqQmI9k_BFZ-nyj7B",
    title: "المحادثات فى اللغة الانجليزية",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    channelVideoCount: 10,
    badge: "10 محادثات حية كاملة",
    desc: "حوارات واقعية تغطي مواقف السفر، العمل، المطاعم، المقابلات الشخصية، وتكوين العلاقات الاجتماعية بثقة.",
    coverYoutubeId: "SjnYpKkc6OU",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM_TxfAoqQmI9k_BFZ-nyj7B"
  },
  {
    id: "PLXqmWMaCBCM_ccRO3hf_aTUxcJQ_Wjf8U",
    title: "نصائح وارشادات - Advice and instructions",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    channelVideoCount: 10,
    badge: "10 نصائح ذهبية للتعلم",
    desc: "إرشادات عملية لتنظيم وقت المذاكرة، واختيار المصادر، وتجاوز العقبات النفسية في تعلم اللغة الإنجليزية.",
    coverYoutubeId: "2pZdh5PckZk",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM_ccRO3hf_aTUxcJQ_Wjf8U"
  },
  {
    id: "PLXqmWMaCBCM8qUQkYIvJ8NWlcOyQI4yMg",
    title: "المسلسلات التعليمية باللغة الإنجليزية",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    channelVideoCount: 8,
    badge: "8 حلقات درامية",
    desc: "متابعة درامية تعليمية شيقة تجمع بين المتعة البصرية وتدريب الأذن على الحوارات اليومية وسرعة الكلام الطبيعية.",
    coverYoutubeId: "vF8b-cgsFjw",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM8qUQkYIvJ8NWlcOyQI4yMg"
  },
  {
    id: "PLXqmWMaCBCM-7ANmh3vFrn5Tl98RdM-PT",
    title: "Let's talk SLANG تعلم الانجليزية باللغة الدارجة",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    channelVideoCount: 3,
    badge: "لغة دارجة وعامية",
    desc: "أبرز الكلمات والتعبيرات الشعبية الدارجة التي لا تذكرها كتب القواعد الأكاديمية ويفضلها الشباب في المحادثات.",
    coverYoutubeId: "eIZUAT99HTc",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM-7ANmh3vFrn5Tl98RdM-PT"
  },
  {
    id: "PLXqmWMaCBCM952n75R7Wo4pRWuWHoWGT8",
    title: "لغة الشارع والحياة اليومية (Idioms & Slang)",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    channelVideoCount: 1,
    badge: "مصطلحات وتعبيرات",
    desc: "المصطلحات والتعبيرات الاصطلاحية (Idioms) الأكثر استخداماً في الشارع والبيئة الاجتماعية الأمريكية.",
    coverYoutubeId: "5D9h9FRdj5s",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM952n75R7Wo4pRWuWHoWGT8"
  },
  {
    id: "PLXqmWMaCBCM9uIbfyHqZXqbC3Ph4jFeah",
    title: "الافعال المركبة .. Phrasal Verbs",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    channelVideoCount: 2,
    badge: "أفعال الجر المركبة",
    desc: "تفكيك الأفعال المركبة (Verb + Preposition) ومعانيها المتعددة وطرق استخدامها السليمة دون لبس.",
    coverYoutubeId: "YvDUpfQ6rGo",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9uIbfyHqZXqbC3Ph4jFeah"
  },
  {
    id: "PLXqmWMaCBCM9WU2Y3fCH1Qp0_Rhjjd9er",
    title: "الاخطاء الشائعة فى اللغة الانجليزية Common Mistakes",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    channelVideoCount: 2,
    badge: "تصحيح الأخطاء الشائعة",
    desc: "تسليط الضوء على الأخطاء الشائعة التي يقع فيها الطلاب العرب وتصويبها بالقاعدة السليمة والبدائل الفصيحة.",
    coverYoutubeId: "H-32hDvWIdw",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9WU2Y3fCH1Qp0_Rhjjd9er"
  },
  {
    id: "PLXqmWMaCBCM8EKJiUJaPuJLYBBA_rfh_U",
    title: "تمارين وإختبارات اللغة الانجليزية",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    channelVideoCount: 3,
    badge: "اختبارات تفاعلية",
    desc: "تطبيقات وتحديات سريعة لقياس مستوى الفهم وتثبيت المعلومات والقواعد بشكل تفاعلي مسلٍ.",
    coverYoutubeId: "4PBcKdvWYNg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM8EKJiUJaPuJLYBBA_rfh_U"
  },
  {
    id: "PLXqmWMaCBCM98SverYBBCsVeEYGmqxfkz",
    title: "إدارة الاعمال باللغة الانجليزية English Business",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    channelVideoCount: 2,
    badge: "إنجليزية المال والأعمال",
    desc: "مصطلحات الاجتماعات، الإيميلات الرسمية، وكتابة السيرة الذاتية والتواصل المهني في بيئة الشركات العالمية.",
    coverYoutubeId: "F6WjYL_hSV8",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM98SverYBBCsVeEYGmqxfkz"
  },
  {
    id: "PLXqmWMaCBCM9LP6cRCWkc1OSk-wptLcuI",
    title: "سلسلة نطق اللغة الانجليزية English Pronunciation",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    channelVideoCount: 2,
    badge: "مخارج النطق الصوتي",
    desc: "تدريبات على الصوتيات الإنجليزية الصعبة، الحروف الصامتة، ونغمة الجملة الصحيحة بأسلوب تدريبي مباشر.",
    coverYoutubeId: "JHkO_kwyqzg",
    playlistUrl: "https://www.youtube.com/playlist?list=PLXqmWMaCBCM9LP6cRCWkc1OSk-wptLcuI"
  },
  {
    id: "PLHpOvGzDWHEY",
    title: "مقاطع شورتس التعليمية القصيرة (Shorts #)",
    category: "shorts",
    categoryLabel: "مقاطع قصيرة",
    channelVideoCount: 166,
    badge: "166 كبسولة سريعة",
    desc: "أكبر مكتبة كبسولات تعليمية سريعة وممتعة تضم 166 مقطع فيديو قصير للمراجعة اليومية واكتساب معلومة في ثوانٍ.",
    coverYoutubeId: "W58bCFpulIw",
    playlistUrl: "https://www.youtube.com/playlist?list=PLHpOvGzDWHEY"
  }
];

// =========================================================
// بيانات الفيديوهات الأساسية للقناة (Default Lessons)
// =========================================================
const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "ما الفرق بين Should have - Could have - Would have ؟",
    playlistId: "PLSUfHvS7zv-E",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "MM70RtCh-dk",
    duration: "11:25",
    desc: "شرح الفروق الجوهرية الدقيقة بين أفعال اللوم والتمني والاحتمالية في الماضي بأسلوب شيق ومبسط مع الأمثلة العملية."
  },
  {
    id: 2,
    title: "تعلم من الافلام - Movies (الحلقة الأولى)",
    playlistId: "PLXqmWMaCBCM-KG7LYWjVFgYeG3eG4-gZw",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    youtubeId: "1k75ZS6F8qU",
    duration: "12:10",
    desc: "تفكيك تعبيرات وجمل السينما الأمريكية ومحاكاة النطق الواقعي السريع للشخصيات والأفلام لكسر حاجز الاستماع."
  },
  {
    id: 3,
    title: "أهم الجمل اليومية فى اللغة الانجليزية (الحلقة 2)",
    playlistId: "PLBMDgAYW_t1Y",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "5Epky3Lrc6o",
    duration: "11:40",
    desc: "المجموعة التفاعلية من أقوى الجمل والمحادثات اليومية الأكثر استخداماً لكسر حاجز الخوف والحديث بطلاقة."
  },
  {
    id: 4,
    title: "اسرار اللغة الانجليزية فى دقيقة (أدوات النفي Dis- Un -Im - In)",
    playlistId: "PLSUfHvS7zv-E",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "9qDpk9ufziE",
    duration: "09:15",
    desc: "قواعد البادئات السلبية (Prefixes) وكيف تحول الكلمات إلى أضدادها بدقة وسهولة دون حفظ عشوائي."
  },
  {
    id: 5,
    title: "دليلك الشامل للتحدث بالإنجليزية كالمحترفين",
    playlistId: "PLXqmWMaCBCM9Ywy3CnIHjVNsWIJo-rPcC",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "wyoaqPjV_ns",
    duration: "14:20",
    desc: "خطوات مدروسة لتطوير الطلاقة وثقة التحدث واختيار المفردات الاحترافية بأسلوب المتحدث الأصلي."
  },
  {
    id: 6,
    title: "المحاكاة - Shadowing باللغة الانجليزية (حلقة تدريبية)",
    playlistId: "PLXqmWMaCBCM8qAVDGR7jbyZ-e476c_iB5",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "Gwa4T7wC0qA",
    duration: "13:45",
    desc: "تدريب عملي على تقنية المحاكاة الصوتية والتسجيل لمخارج الحروف ونبرة الصوت الإنجليزية السليمة."
  },
  {
    id: 7,
    title: "كورس اللغة الانجليزية المجانى من Oxford (المقدمة والقواعد)",
    playlistId: "PLXqmWMaCBCM9vGP5hW6I9W7ssGGt4bMRo",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "zB_4qoVN2Hc",
    duration: "18:30",
    desc: "شرح شامل لمنهج أوكسفورد لتعلم الإنجليزية مع التمارين التطبيقية والشرح العملي المنظم."
  },
  {
    id: 8,
    title: "تعلم الكلمات فى جمل باللغة الانجليزية (حلقة تطبيقية)",
    playlistId: "PLXqmWMaCBCM880EmwxdcxWwKpVHOOYU8g",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    youtubeId: "MsU02jNQF3o",
    duration: "10:50",
    desc: "حفظ الكلمات والمصطلحات في سياق جمل حية وتجنب الحفظ المنفرد الجاف، لترسيخ المفردات واسترجاعها التلقائي."
  },
  {
    id: 9,
    title: "القصص القصيرة English Short Stories (حكاية تعليمية ممتعة)",
    playlistId: "PLXqmWMaCBCM9iN9hHBgKP3ICpsKgKBIlj",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    youtubeId: "O8eg6ctw_GY",
    duration: "12:15",
    desc: "تطوير مهارة الاستماع والفهم من خلال حكايات وقصص إنجليزية مشوقة ومسجلة بنطق واضح."
  },
  {
    id: 10,
    title: "المحادثات فى اللغة الانجليزية (محادثة عملية)",
    playlistId: "PLXqmWMaCBCM_TxfAoqQmI9k_BFZ-nyj7B",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "SjnYpKkc6OU",
    duration: "11:10",
    desc: "حوارات واقعية تغطي مواقف السفر، العمل، المطاعم، المقابلات الشخصية، وتكوين العلاقات بثقة."
  },
  {
    id: 11,
    title: "المسلسلات التعليمية باللغة الإنجليزية (حلقة تفاعلية)",
    playlistId: "PLXqmWMaCBCM8qUQkYIvJ8NWlcOyQI4yMg",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    youtubeId: "vF8b-cgsFjw",
    duration: "09:40",
    desc: "متابعة درامية تعليمية شيقة تجمع بين المتعة البصرية وتدريب الأذن على الحوارات اليومية وسرعة الكلام الطبيعية."
  },
  {
    id: 12,
    title: "Let's talk SLANG تعلم الانجليزية باستخدام اللغة الدارجة",
    playlistId: "PLXqmWMaCBCM-7ANmh3vFrn5Tl98RdM-PT",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    youtubeId: "eIZUAT99HTc",
    duration: "08:20",
    desc: "أبرز الكلمات والتعبيرات الشعبية الدارجة التي لا تذكرها كتب القواعد الأكاديمية ويفضلها الشباب."
  },
  {
    id: 13,
    title: "لغة الشارع والحياة اليومية: أهم المصطلحات (Idioms & Slang)",
    playlistId: "PLXqmWMaCBCM952n75R7Wo4pRWuWHoWGT8",
    category: "slang",
    categoryLabel: "أفلام ومصطلحات دارجة",
    youtubeId: "5D9h9FRdj5s",
    duration: "07:50",
    desc: "المصطلحات والتعبيرات الاصطلاحية (Idioms) الأكثر استخداماً في الشارع والبيئة الاجتماعية الأمريكية."
  },
  {
    id: 14,
    title: "الافعال المركبة .. Phrasal Verbs (شرح وتطبيق)",
    playlistId: "PLXqmWMaCBCM9uIbfyHqZXqbC3Ph4jFeah",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "YvDUpfQ6rGo",
    duration: "10:15",
    desc: "تفكيك الأفعال المركبة (Verb + Preposition) ومعانيها المتعددة وطرق استخدامها السليمة دون لبس."
  },
  {
    id: 15,
    title: "الاخطاء الشائعة فى اللغة الانجليزية Common Mistakes",
    playlistId: "PLXqmWMaCBCM9WU2Y3fCH1Qp0_Rhjjd9er",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "H-32hDvWIdw",
    duration: "09:30",
    desc: "تسليط الضوء على الأخطاء الشائعة التي يقع فيها الطلاب العرب وتصويبها بالقاعدة السليمة والبدائل الفصيحة."
  },
  {
    id: 16,
    title: "تمارين وإختبارات اللغة الانجليزية (تحدي سريع)",
    playlistId: "PLXqmWMaCBCM8EKJiUJaPuJLYBBA_rfh_U",
    category: "grammar",
    categoryLabel: "قواعد ودورات شاملة",
    youtubeId: "4PBcKdvWYNg",
    duration: "08:10",
    desc: "تطبيقات وتحديات سريعة لقياس مستوى الفهم وتثبيت المعلومات والقواعد بشكل تفاعلي مسلٍ."
  },
  {
    id: 17,
    title: "إدارة الاعمال باللغة الانجليزية English business",
    playlistId: "PLXqmWMaCBCM98SverYBBCsVeEYGmqxfkz",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    youtubeId: "F6WjYL_hSV8",
    duration: "11:55",
    desc: "مصطلحات الاجتماعات، الإيميلات الرسمية، وكتابة السيرة الذاتية والتواصل المهني في بيئة الشركات العالمية."
  },
  {
    id: 18,
    title: "سلسلة نطق اللغة الانجليزية English Pronunciation",
    playlistId: "PLXqmWMaCBCM9LP6cRCWkc1OSk-wptLcuI",
    category: "pronunciation",
    categoryLabel: "نطق ومحادثة",
    youtubeId: "JHkO_kwyqzg",
    duration: "12:00",
    desc: "تدريبات على الصوتيات الإنجليزية الصعبة، الحروف الصامتة، ونغمة الجملة الصحيحة بأسلوب تدريبي مباشر."
  },
  {
    id: 19,
    title: "نصائح وارشادات - Advice and instructions لتعلم الإنجليزية",
    playlistId: "PLXqmWMaCBCM_ccRO3hf_aTUxcJQ_Wjf8U",
    category: "vocabulary",
    categoryLabel: "مفردات وقصص",
    youtubeId: "2pZdh5PckZk",
    duration: "10:30",
    desc: "إرشادات عملية لتنظيم وقت المذاكرة، واختيار المصادر، وتجاوز العقبات النفسية في تعلم اللغة الإنجليزية."
  },
  {
    id: 20,
    title: "مقاطع شورتس التعليمية القصيرة (Shorts #)",
    playlistId: "PLHpOvGzDWHEY",
    category: "shorts",
    categoryLabel: "مقاطع قصيرة",
    youtubeId: "W58bCFpulIw",
    duration: "01:00",
    desc: "كبسولة تعليمية سريعة وممتعة من مكتبة الشورتس التي تضم 166 مقطع فيديو قصير للمراجعة اليومية."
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
let showAllPlaylistsInView = false;
let currentPlayingLesson = null;
let currentActivePlaylistId = null;

// عناصر الواجهة الأساسية
const lessonsGrid = document.getElementById('lessons-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const loadMoreContainer = document.getElementById('load-more-container');
const loadMoreBtn = document.getElementById('load-more-lessons-btn');
const backNavWrapper = document.getElementById('back-nav-wrapper');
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
const adminVideoDesc = document.getElementById('admin-video-desc');
const adminSubmitBtn = document.getElementById('admin-submit-btn');
const adminThumbPreviewBox = document.getElementById('admin-thumb-preview-box');
const adminThumbImg = document.getElementById('admin-thumb-img');
const adminPreviewId = document.getElementById('admin-preview-id');

// عناصر إنشاء قائمة تشغيل جديدة داخل لوحة الأدمن
const toggleAddPlaylistBtn = document.getElementById('toggle-add-playlist-btn');
const newPlaylistDrawer = document.getElementById('new-playlist-drawer');
const closePlaylistDrawerBtn = document.getElementById('close-playlist-drawer-btn');
const newPlTitle = document.getElementById('new-pl-title');
const newPlUrl = document.getElementById('new-pl-url');
const newPlCategory = document.getElementById('new-pl-category');
const newPlVideoCount = document.getElementById('new-pl-video-count');
const newPlDesc = document.getElementById('new-pl-desc');
const saveNewPlaylistBtn = document.getElementById('save-new-playlist-btn');

// زر تبديل الوضع الليلي / النهاري
const themeToggleBtn = document.getElementById('theme-toggle-btn');

// =========================================================
// استخراج معرّف يوتيوب بدقة من مختلف صيغ الروابط
// =========================================================
function extractYouTubeId(url) {
  if (!url) return null;
  const cleanUrl = url.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(cleanUrl)) {
    return cleanUrl;
  }
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=|shorts\/)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = cleanUrl.match(regExp);
  return match ? match[1] : null;
}

// الحصول على رابط أفضل صورة مصغرة
function getYouTubeThumb(youtubeId) {
  return `https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`;
}

// استرجاع وحفظ قوائم التشغيل المخصصة التي يضيفها مستر عادل
function getStoredCustomPlaylists() {
  try {
    const raw = localStorage.getItem('newway_custom_playlists');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCustomPlaylists(list) {
  try {
    localStorage.setItem('newway_custom_playlists', JSON.stringify(list));
  } catch (e) {
    console.error('Error saving custom playlists', e);
  }
}

function getAllPlaylists() {
  const custom = getStoredCustomPlaylists();
  return [...DEFAULT_PLAYLISTS, ...custom];
}

// ملء قائمة الاختيار في لوحة الأدمن بكافة قوائم التشغيل (الأساسية + المضافة حديثاً)
function populateAdminCategorySelect() {
  if (!adminVideoCategory) return;
  const currentVal = adminVideoCategory.value;
  adminVideoCategory.innerHTML = '';
  const allPls = getAllPlaylists();
  allPls.forEach(pl => {
    const opt = document.createElement('option');
    opt.value = pl.id;
    opt.textContent = `${pl.title} (${pl.channelVideoCount || 1} فيديوهات)`;
    adminVideoCategory.appendChild(opt);
  });
  if (currentVal && allPls.some(p => p.id === currentVal)) {
    adminVideoCategory.value = currentVal;
  }
}

// =========================================================
// دوال العرض (Rendering)
// =========================================================

// حساب عدد الفيديوهات المتاحة في القائمة
function getPlaylistAvailableCount(plId) {
  const all = getAllLessons();
  const count = all.filter(l => l.playlistId === plId).length;
  return count;
}

// الحصول على أول فيديو في قائمة التشغيل
function getFirstVideoOfPlaylist(plId, defaultCoverId) {
  const all = getAllLessons();
  return all.find(l => l.playlistId === plId) || all.find(l => l.youtubeId === defaultCoverId) || null;
}

// عرض قوائم التشغيل (Playlists) عندما يكون التبويب في "الكل (All)"
function renderPlaylists(playlistsToRender) {
  lessonsGrid.innerHTML = '';

  if (playlistsToRender.length === 0) {
    lessonsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--primary);"></i>
        <p style="font-size: 1.1rem; font-weight: 700;">لا توجد قوائم تشغيل مطابقة لبحثك</p>
      </div>
    `;
    loadMoreContainer.style.display = 'none';
    return;
  }

  // عرض أول 3 قوائم تشغيل فقط افتراضياً، وسهم يشير لأسفل لعرض باقي السلاسل
  const limit = showAllPlaylistsInView ? playlistsToRender.length : 3;
  const visiblePlaylists = playlistsToRender.slice(0, limit);

  visiblePlaylists.forEach(pl => {
    const firstVideo = getFirstVideoOfPlaylist(pl.id, pl.coverYoutubeId);
    const coverId = firstVideo ? firstVideo.youtubeId : pl.coverYoutubeId;
    const thumbUrl = getYouTubeThumb(coverId);
    const countDisplay = pl.channelVideoCount ? `${pl.channelVideoCount} فيديو في القناة` : pl.badge;

    const card = document.createElement('article');
    card.className = 'playlist-card';
    card.setAttribute('role', 'article');
    card.innerHTML = `
      <div class="playlist-thumb-wrapper">
        <img src="${thumbUrl}" alt="${pl.title}" class="playlist-thumb" loading="lazy" width="480" height="270">
        <div class="playlist-badge-tag">
          <i class="fa-solid fa-list-ul"></i>
          <span>${countDisplay}</span>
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
          <button type="button" class="btn-open-playlist" data-playlist-id="${pl.id}">
            <i class="fa-solid fa-folder-open"></i>
            <span>استعراض دروس السلسلة</span>
          </button>
          ${firstVideo ? `
            <button type="button" class="btn-play-first" data-video-id="${firstVideo.id}" title="تشغيل أول فيديو من القائمة">
              <i class="fa-solid fa-circle-play"></i>
              <span>تشغيل الفيديو</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;

    // زر استعراض دروس القائمة المحددة
    card.querySelector('.btn-open-playlist').addEventListener('click', (e) => {
      e.stopPropagation();
      openPlaylistLessons(pl);
    });

    // زر تشغيل أول درس
    const playFirstBtn = card.querySelector('.btn-play-first');
    if (playFirstBtn && firstVideo) {
      playFirstBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openVideoModal(firstVideo);
      });
    }

    // الضغط على البطاقة ككل يفتح السلسلة
    card.addEventListener('click', () => {
      openPlaylistLessons(pl);
    });

    lessonsGrid.appendChild(card);
  });

  // التحكم بظهور زر وسهم مشاهدة باقي قوائم التشغيل
  if (playlistsToRender.length > limit && !showAllPlaylistsInView) {
    loadMoreContainer.style.display = 'flex';
    loadMoreBtn.querySelector('span').textContent = `استعراض باقي قوائم التشغيل والسلاسل (${playlistsToRender.length} سلسلة).. اضغط هنا`;
  } else {
    loadMoreContainer.style.display = 'none';
  }
}

// فتح دروس قائمة محددة
function openPlaylistLessons(pl) {
  currentActivePlaylistId = pl.id;
  currentCategory = pl.category;
  showAllLessonsInView = true;
  showAllPlaylistsInView = false;

  // تنشيط زر التبويب المناسب
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === pl.category);
  });

  const allLessons = getAllLessons();
  const playlistLessons = allLessons.filter(l => l.playlistId === pl.id || l.category === pl.category);

  if (backNavWrapper) backNavWrapper.classList.remove('hidden');

  renderLessons(playlistLessons);

  // التمرير السلس نحو الدروس
  document.getElementById('lessons-section').scrollIntoView({ behavior: 'smooth' });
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

  // عرض أول 6 دروس افتراضياً في حالة وجود دروس كثيرة
  const limit = showAllLessonsInView ? lessonsToRender.length : 6;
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
          <span class="card-badge badge-${lesson.category}">${lesson.categoryLabel || 'درس إنجليزي'}</span>
        </div>
        <h3 class="card-title">${lesson.title}</h3>
        <p class="card-desc">${lesson.desc || 'درس مميز من أكاديمية New Way لتعليم الإنجليزية مع الأستاذ عادل طاهر'}</p>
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
  if (lessonsToRender.length > limit && !showAllLessonsInView) {
    loadMoreContainer.style.display = 'flex';
  } else {
    loadMoreContainer.style.display = 'none';
  }
}

// تحديث الواجهة الرئيسية بناء على الحالة الحالية
function updateMainView() {
  const allLessons = getAllLessons();
  const allPlaylists = getAllPlaylists();

  if (currentCategory === 'all') {
    currentActivePlaylistId = null;
    if (backNavWrapper) backNavWrapper.classList.add('hidden');

    let filteredPlaylists = allPlaylists;
    if (currentSearchQuery) {
      const q = currentSearchQuery.toLowerCase();
      filteredPlaylists = allPlaylists.filter(p => 
        p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      );

      // إذا لم يجد تطابقاً في أسماء القوائم، يبحث في الفيديوهات مباشرة ويعرضها
      if (filteredPlaylists.length === 0) {
        const matchingVideos = allLessons.filter(l => 
          l.title.toLowerCase().includes(q) || (l.desc && l.desc.toLowerCase().includes(q))
        );
        if (backNavWrapper) backNavWrapper.classList.remove('hidden');
        renderLessons(matchingVideos);
        return;
      }
    }

    renderPlaylists(filteredPlaylists);

  } else {
    // تصفح قسم منتقى (قواعد، نطق، أفلام وعامية، مفردات، شورتس)
    let categoryPlaylists = allPlaylists.filter(p => p.category === currentCategory);
    let categoryLessons = allLessons.filter(l => l.category === currentCategory);

    const catBtn = document.querySelector(`.filter-btn[data-category="${currentCategory}"]`);
    const catName = catBtn ? catBtn.textContent.trim() : currentCategory;

    if (currentSearchQuery) {
      const q = currentSearchQuery.toLowerCase();
      categoryLessons = categoryLessons.filter(l => 
        l.title.toLowerCase().includes(q) || (l.desc && l.desc.toLowerCase().includes(q))
      );
    }

    if (backNavWrapper) backNavWrapper.classList.remove('hidden');

    renderLessons(categoryLessons);
  }
}

// التبديل بين التصنيفات
function switchCategory(cat) {
  currentCategory = cat;
  currentActivePlaylistId = null;
  showAllLessonsInView = false;
  showAllPlaylistsInView = false;

  filterBtns.forEach(btn => {
    const isAct = btn.dataset.category === cat;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
  });

  updateMainView();
}

// =========================================================
// المشغل السريع (Video Modal) - تشغيل فوري بدون أي تشتيت
// =========================================================
function openVideoModal(lesson) {
  currentPlayingLesson = lesson;

  modalTitle.textContent = lesson.title;
  modalCategory.textContent = lesson.categoryLabel || 'درس إنجليزي';
  modalCategory.className = `card-badge badge-${lesson.category}`;

  const pl = DEFAULT_PLAYLISTS.find(p => p.id === lesson.playlistId || p.category === lesson.category);
  if (pl) {
    modalPlaylistBadge.textContent = pl.title.split('(')[0].trim();
    modalPlaylistBadge.style.display = 'inline-block';
    modalChannelPlaylistLink.href = pl.playlistUrl;
    modalChannelPlaylistLink.style.display = 'inline-flex';
  } else {
    modalPlaylistBadge.style.display = 'none';
    modalChannelPlaylistLink.style.display = 'none';
  }

  modalDesc.textContent = lesson.desc || 'شرح مبسط وتطبيقي من الأستاذ عادل طاهر لإتقان المحادثة والقواعد باللغة الإنجليزية.';
  modalYoutubeLink.href = `https://www.youtube.com/watch?v=${lesson.youtubeId}`;

  // تشغيل الفيديو فوراً (Autoplay)
  modalIframe.src = `https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  lessonModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  modalIframe.src = '';
  currentPlayingLesson = null;
  lessonModal.classList.remove('show');
  document.body.style.overflow = '';
}

// =========================================================
// لوحة تحكم أدمن الموقع مستر عادل (Admin Modal)
// =========================================================
function openAdminModal() {
  populateAdminCategorySelect();
  adminModal.classList.add('show');
  document.body.style.overflow = 'hidden';
  adminVideoUrl.focus();
}

function closeAdminModal() {
  adminModal.classList.remove('show');
  document.body.style.overflow = '';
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
  const selectedPlId = adminVideoCategory.value;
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

  const allPls = getAllPlaylists();
  const pl = allPls.find(p => p.id === selectedPlId);
  const catVal = pl ? pl.category : 'grammar';
  const catLabel = pl ? pl.categoryLabel : 'قواعد ودورات شاملة';

  const newLesson = {
    id: Date.now(),
    title: titleVal,
    playlistId: selectedPlId,
    category: catVal,
    categoryLabel: catLabel,
    youtubeId: id,
    duration: 'فيديو',
    desc: descVal || 'درس جديد ومميز من الأستاذ عادل طاهر تم نشره على قناة New Way Academy.',
    dateAdded: new Date().toISOString().split('T')[0]
  };

  const custom = getStoredCustomLessons();
  custom.unshift(newLesson);
  saveCustomLessons(custom);

  adminVideoUrl.value = '';
  adminVideoTitle.value = '';
  adminVideoDesc.value = '';
  adminThumbPreviewBox.classList.add('hidden');

  updateMainView();

  alert(`🎉 رائع يا مستر عادل! تم ربط وحفظ الفيديو "${titleVal}" بنجاح ضمن قائمة "${pl ? pl.title : ''}"، وأصبح متاحاً للطلاب في الموقع الآن!`);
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

  // زر العودة لكافة قوائم التشغيل
  backToPlaylistsBtn.addEventListener('click', () => {
    switchCategory('all');
  });

  // زر مشاهدة باقي الدروس أو السلاسل
  loadMoreBtn.addEventListener('click', () => {
    if (currentCategory === 'all') {
      showAllPlaylistsInView = true;
      updateMainView();
    } else {
      showAllLessonsInView = true;
      updateMainView();
    }
  });

  // زر فتح/إغلاق نموذج إضافة قائمة تشغيل جديدة
  if (toggleAddPlaylistBtn && newPlaylistDrawer) {
    toggleAddPlaylistBtn.addEventListener('click', () => {
      newPlaylistDrawer.classList.toggle('hidden');
      if (!newPlaylistDrawer.classList.contains('hidden') && newPlTitle) {
        newPlTitle.focus();
      }
    });
  }

  if (closePlaylistDrawerBtn && newPlaylistDrawer) {
    closePlaylistDrawerBtn.addEventListener('click', () => {
      newPlaylistDrawer.classList.add('hidden');
    });
  }

  // حفظ وإدراج قائمة تشغيل جديدة داخل الموقع
  if (saveNewPlaylistBtn) {
    saveNewPlaylistBtn.addEventListener('click', () => {
      const titleVal = newPlTitle ? newPlTitle.value.trim() : '';
      const rawUrl = newPlUrl ? newPlUrl.value.trim() : '';
      const catVal = newPlCategory ? newPlCategory.value : 'grammar';
      const catLabel = newPlCategory ? newPlCategory.options[newPlCategory.selectedIndex].text : 'قواعد ودورات شاملة';
      const countVal = newPlVideoCount ? newPlVideoCount.value.trim() : '';
      const descVal = newPlDesc ? newPlDesc.value.trim() : '';

      if (!titleVal) {
        alert('يرجى كتابة عنوان قائمة التشغيل الجديدة أولاً!');
        if (newPlTitle) newPlTitle.focus();
        return;
      }

      let plId = null;
      if (rawUrl) {
        const match = rawUrl.match(/[?&]list=([^#&?]+)/);
        if (match) {
          plId = match[1];
        } else if (rawUrl.startsWith('PL')) {
          plId = rawUrl;
        }
      }
      if (!plId) {
        plId = 'PL_CUSTOM_' + Date.now();
      }

      const currentVideoId = extractYouTubeId(adminVideoUrl.value);
      const coverId = currentVideoId || '5Epky3Lrc6o';

      const newPl = {
        id: plId,
        title: titleVal,
        category: catVal,
        categoryLabel: catLabel,
        channelVideoCount: parseInt(countVal) || 1,
        badge: countVal ? `${countVal} فيديوهات` : 'سلسلة جديدة',
        desc: descVal || 'سلسلة تعليمية جديدة ومميزة من الأستاذ عادل طاهر على قناة New Way Academy.',
        coverYoutubeId: coverId,
        playlistUrl: rawUrl || `https://www.youtube.com/playlist?list=${plId}`
      };

      const customPls = getStoredCustomPlaylists();
      customPls.push(newPl);
      saveCustomPlaylists(customPls);

      populateAdminCategorySelect();
      adminVideoCategory.value = plId;

      if (newPlTitle) newPlTitle.value = '';
      if (newPlUrl) newPlUrl.value = '';
      if (newPlVideoCount) newPlVideoCount.value = '';
      if (newPlDesc) newPlDesc.value = '';
      newPlaylistDrawer.classList.add('hidden');

      updateMainView();
      alert(`🎉 تم إنشاء قائمة التشغيل "${titleVal}" بنجاح وإضافتها للموقع وتحديدها تلقائياً!`);
    });
  }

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

  // التهيئة الأولية وعرض قوائم التشغيل
  updateMainView();

  // التعامل مع الروابط المباشرة والـ Hash للأرشفة وسهولة الوصول
  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'admin') {
      openAdminModal();
    } else if (['grammar', 'pronunciation', 'slang', 'vocabulary', 'shorts'].includes(hash)) {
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
