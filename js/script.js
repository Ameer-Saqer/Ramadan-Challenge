// ==================== الثوابت والمتغيرات العامة ====================
const STORAGE_KEYS = {
  COMPLETED: "completed",
  HISTORY: "history",
  STREAK: "streak",
  QURAN_PROGRESS: "quranProgress",
  QURAN_HISTORY: "quranHistory",
};

// أيقونات رمضانية للعروض
const RAMADAN_ICONS = {
  success: "🌙",
  challenge: "🏮",
  quran: "📖",
  star: "⭐",
  lantern: "🪔",
  mosque: "🕌",
  moon: "🌙",
  dates: "🍊",
};

// رسائل تحفيزية متنوعة
const MOTIVATIONAL_MESSAGES = [
  { text: "ما شاء الله! استمر على هذا الأداء الرائع! ✨", icon: "🏆" },
  { text: "🌙 رمضان كريم! بارك الله فيك!", icon: "🕌" },
  { text: "أنت قريب من الإنجاز الكامل! 🔥", icon: "⭐" },
  { text: "حافظ على التقدم يوميًا 💪", icon: "🌙" },
  { text: "تقبل الله صيامك وقيامك 🤲", icon: "🪔" },
  { text: "اللهم بارك له في وقته وجهده 🌟", icon: "📖" },
];

// التحديات اليومية
const challenges = [
  "صلاة الفجر في وقتها",
  "قراءة 10 صفحات قرآن",
  "الاستغفار 300 مرة",
  "صلاة ركعتين قيام ليل",
  "قراءة تفسير سورة قصيرة",
  "قراءة سيرة صحابي",
  "صدقة ولو بسيطة",
  "الدعاء للوالدين",
  "مشاركة فائدة دينية",
  "التسامح مع شخص بينك وبينه خصام",
  "الإكثار من الصلاة على النبي صلى الله عليه وسلم",
  "أداء صلاة الضحى ركعتين بخشوع",
  "ختم سورة قصيرة حفظًا",
  "تكرار دعاء معين 100 مرة",
  "حفظ 5 آيات جديدة",
  "مشاركة اقتباس أو دعاء على وسائل التواصل للخير",
  "مشاهدة فيديو قصير مفيد دينياً",
  "الإكثار من قول رب اني لما انزلت الي من خير فقير",
  "الدعاء للأموات بالرحمة والمغفرة",
  "التصدق عن شخص آخر نيابةً عنه",
  "صلاة قيام الليل 4 ركعات",
  "التزام بـ هدوء ساعة كاملة بعد العصر للذكر والدعاء",
  "تكرار ذكر لا حول ولا قوة إلا بالله 100 مرة",
  "مراجعة جزء صغير من حفظك السابق",
  "قراءة جزئين كاملين خلال يوم",
  "قول سبحان الله، الحمد لله، لا اله الا الله , الله اكبر 100 مرة",
  "الدعاء للمسلمين عامة، خاصة الفقراء والمحتاجين",
  "كتابة 3 أمور أنجزتها في رمضان وحمد الله عليها",
  "عمل نية صادقة للثواب بعد رمضان",
  "دعاء شامل للأهل",
];

// المكافآت الإضافية
const bonusTasks = [
  "اذكر الله 200 مرة الآن",
  "اشكر الله على نعمه الكثيرة",
  "قراءة جزئين كاملين خلال يوم",
  "تخصيص 15 دقيقة تدبر فقط",
  "ادعي لنفسك و لمن حولك بكل خير",
];

// أسئلة المسابقة
const quizQuestions = [
  {
    q: "كم ركعة صلاة التراويح؟",
    options: ["8", "20", "10", "12"],
    answer: "8",
  },
  {
    q: "في أي شهر صوم المسلمين؟",
    options: ["شعبان", "رمضان", "شوال", "ذو القعدة"],
    answer: "رمضان",
  },
  {
    q: "ما اسم الوجبة قبل الفجر؟",
    options: ["إفطار", "سحور", "عشاء", "ظهر"],
    answer: "سحور",
  },
  {
    q: "ما اسم صلاة الليل في رمضان؟",
    options: ["عشاء", "تروايح", "ضحى", "وتر"],
    answer: "تروايح",
  },
  {
    q: "ما اسم الإفطار عند غروب الشمس؟",
    options: ["إفطار", "سحور", "تراويح", "زكاة"],
    answer: "إفطار",
  },
  {
    q: "كم عدد أيام رمضان عادة؟",
    options: ["10", "20", "29 أو 30", "31"],
    answer: "29 أو 30",
  },
  {
    q: "في أي شهر نزل القرآن؟",
    options: ["رجب", "شعبان", "رمضان", "رأبعه"],
    answer: "رمضان",
  },
  {
    q: "ما حكم صيام رمضان على المسلم البالغ؟",
    options: ["واجب", "مستحب", "مباح", "حرام"],
    answer: "واجب",
  },
  {
    q: "ما اسم الزكاة المفروضة في نهاية رمضان؟",
    options: ["زكاة المال", "زكاة الفطر", "صدقة", "عطاء"],
    answer: "زكاة الفطر",
  },
  {
    q: "ما معنى كلمة رمضان؟",
    options: ["حرارة", "برد", "مطر", "نسيم"],
    answer: "حرارة",
  },
  {
    q: "أي صلاة تذكر في رمضان بعد العشاء؟",
    options: ["الفجر", "العصر", "التراويح", "الضحى"],
    answer: "التراويح",
  },
  {
    q: "كم مرة يجب صيام رمضان؟",
    options: ["مرة واحدة", "سنة", "كل يوم", "مرة كل شهر"],
    answer: "مرة واحدة",
  },
  {
    q: "ماذا يجب على المسلم عند الفطور؟",
    options: ["الوضوء", "الدعاء", "الأذان", "الصلاة"],
    answer: "الدعاء",
  },
  {
    q: "ما فضل ليلة القدر؟",
    options: ["خير من ألف شهر", "مثل صلاة يومين", "صلاة سنة", "لا فضل"],
    answer: "خير من ألف شهر",
  },
  {
    q: "من يصوم عن غير عذر؟",
    options: ["لا شيء", "يجبر القضاء", "لا يجوز", "يجبر القضاء والفدية"],
    answer: "يجبر القضاء والفدية",
  },
  {
    q: "ما الركن الرابع في الإسلام الذي يتضمن الصيام؟",
    options: ["الشهادتان", "الزكاة", "الحج", "الصيام"],
    answer: "الصيام",
  },
  {
    q: "ما أول شيء نزل من القرآن؟",
    options: ["البقرة", "القدر", "المائدة", "الفتح"],
    answer: "القدر",
  },
  {
    q: "أي صلاة تُقرأ في تسحر الصائم؟",
    options: ["الفجر", "العصر", "العشاء", "الضحى"],
    answer: "الفجر",
  },
  {
    q: "ما اسم صلاة الوداع قبل الإفطار؟",
    options: ["العشاء", "العصر", "الوتر", "السحور"],
    answer: "السحور",
  },
  {
    q: "من يُعفى من الصيام؟",
    options: ["الصبيان", "المريض", "السفر", "كل ما سبق"],
    answer: "كل ما سبق",
  },
  {
    q: "كم مرة ينزل القرآن في رمضان؟",
    options: ["مرة فقط", "مرتين", "ثلاث مرات", "أربع مرات"],
    answer: "مرة فقط",
  },
  {
    q: "ما اسم صلاة العيد بعد رمضان؟",
    options: ["العيد", "التراويح", "الضحى", "الوتر"],
    answer: "العيد",
  },
  {
    q: "أي عمل يزيد في الثواب في رمضان؟",
    options: ["القراءة فقط", "الذكر فقط", "الأعمال الصالحة", "اللعب"],
    answer: "الأعمال الصالحة",
  },
  {
    q: "الصيام يشمل الامتناع عن؟",
    options: ["الأكل فقط", "الشرب فقط", "الكل", "الضحى فقط"],
    answer: "الكل",
  },
  {
    q: "ما اسم الدعاء عند الإفطار؟",
    options: ["دعاء السفر", "دعاء الإفطار", "دعاء الهم", "دعاء الاستغفار"],
    answer: "دعاء الإفطار",
  },
  {
    q: "ما الهدف من الصيام؟",
    options: ["الراحة", "التقوى", "اللعب", "الراحة فقط"],
    answer: "التقوى",
  },
  {
    q: "ما الوقت المسموح فيه الإفطار للمريض؟",
    options: ["طوال اليوم", "بعد الظهر", "عند الضرورة", "قبل الفجر"],
    answer: "عند الضرورة",
  },
  {
    q: "ما الذي يغلق في رمضان حسب الحديث؟",
    options: ["جهنم", "الجنة", "الكعبة", "المدينة"],
    answer: "جهنم",
  },
  {
    q: "ما الذي يصرف في رمضان عن الصائم؟",
    options: ["الشيطان", "الطعام", "الشراب", "الضحك"],
    answer: "الشيطان",
  },
  {
    q: "كم عدد أجزاء القرآن الكريم؟",
    options: ["20", "30", "40", "60"],
    answer: "30",
  },
  {
    q: "في أي ليلة نزل القرآن؟",
    options: [
      "ليلة القدر",
      "ليلة الإسراء",
      "ليلة النصف من شعبان",
      "ليلة الجمعة",
    ],
    answer: "ليلة القدر",
  },
  {
    q: "ما أول ما نزل من القرآن؟",
    options: ["اقرأ باسم ربك", "البقرة", "القدر", "المائدة"],
    answer: "اقرأ باسم ربك",
  },
];

// ==================== إدارة التخزين المحلي ====================
const storage = {
  get: (key, defaultValue = null) => {
    const item = localStorage.getItem(key);
    try {
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return item || defaultValue;
    }
  },
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
};

// تحميل البيانات المحفوظة
let completed = storage.get(STORAGE_KEYS.COMPLETED, []);
let history = storage.get(STORAGE_KEYS.HISTORY, []);
let streak = storage.get(STORAGE_KEYS.STREAK, 0);
let quranProgress = storage.get(STORAGE_KEYS.QURAN_PROGRESS, 0);
let quranHistory = storage.get(STORAGE_KEYS.QURAN_HISTORY, []);

// متغيرات المسابقة
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// ==================== دوال مساعدة ====================
function showRamadanAlert({
  title,
  text,
  icon = "success",
  confirmText = "الحمد لله",
  withConfetti = false,
}) {
  const ramadanIcon = RAMADAN_ICONS[icon] || RAMADAN_ICONS.success;

  return Swal.fire({
    title: `${ramadanIcon} ${title}`,
    html: text,
    icon: icon,
    confirmButtonText: confirmText,
    background: "#1a2a3a",
    color: "#fff",
    confirmButtonColor: "#10b981",
    backdrop: `
      rgba(0,0,0,0.8)
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='52' height='52' viewBox='0 0 40 40'%3E%3Ctext x='0' y='30' font-size='30'%3E %3C/text%3E%3C/svg%3E")
      left top
      no-repeat
    `,
    showClass: {
      popup: "animate__animated animate__fadeInUp animate__faster",
    },
    hideClass: {
      popup: "animate__animated animate__fadeOutDown animate__faster",
    },
    customClass: {
      popup: "rounded-3xl border-4 border-yellow-500 shadow-2xl",
      title: "text-3xl font-bold text-yellow-400",
      htmlContainer: "text-lg leading-relaxed",
      confirmButton: "px-8 py-3 rounded-2xl text-lg font-bold",
    },
  }).then(() => {
    if (withConfetti) launchRamadanConfetti();
  });
}

// ==================== دوال تحديث الواجهة ====================
function updateUI() {
  const points = completed.length + quranProgress;
  document.getElementById("points").innerText = points;

  const level = Math.floor(points / 10) + 1;
  document.getElementById("level").innerText = level;

  let badge = "🌱 مبتدئ";
  if (level >= 2) badge = "🌿 متوسط";
  if (level >= 4) badge = "🌳 متقدم";
  if (level >= 6) badge = "🏆 محترف";
  if (level >= 8) badge = "👑 رمضاني";
  document.getElementById("badge").innerText = badge;

  document.getElementById("streak").innerText = streak;

  // شريط التقدم
  const bar = document.getElementById("progressBar");
  bar.style.width = Math.min((completed.length / 30) * 100, 100) + "%";

  // تحديث التقييم بالنجوم
  updateStarRating(completed.length);
}

function updateStarRating(completedCount) {
  const starRating = document.getElementById("starRating");
  if (!starRating) return;

  const starsCount = Math.min(5, Math.ceil(completedCount / 6));
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < starsCount) {
      stars += "⭐";
    } else {
      stars += "☆";
    }
  }
  starRating.innerHTML = stars;
}

// ==================== آية اليوم ====================
async function showVersePopup() {
  try {
    const randomAyah = Math.floor(Math.random() * 6236) + 1;
    const response = await fetch(
      `https://api.alquran.cloud/v1/ayah/${randomAyah}/quran-uthmani`,
    );
    const data = await response.json();

    const verseText = data.data.text;
    const surahName = data.data.surah.name;
    const ayahNumber = data.data.numberInSurah;

    showRamadanAlert({
      title: "آية اليوم 🌙",
      text: `
        <div class="text-center">
          <div class="text-5xl mb-6 animate-bounce">🕌</div>
          <div class="font-arabic text-2xl leading-loose mb-6 p-6 bg-gray-800 rounded-2xl border-2 border-yellow-500">
            ﴿ ${verseText} ﴾
          </div>
          <div class="flex justify-center items-center gap-4">
            <span class="bg-gradient-to-r from-yellow-500 to-amber-600 text-black px-6 py-2 rounded-full text-lg font-bold">
              ${surahName}
            </span>
            <span class="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-full text-lg font-bold">
              آية ${ayahNumber}
            </span>
          </div>
          <div class="mt-4 text-yellow-400 text-2xl">
            ⭐⭐⭐
          </div>
        </div>
      `,
      icon: "success",
      confirmText: "🤍 تدبرتها",
    });
  } catch (error) {
    console.error("Error fetching verse:", error);
    showRamadanAlert({
      title: "🌸 تذكير",
      text: "اذكر الله يذكرك 🤍",
      icon: "info",
      confirmText: "اللهم ذكرني",
    });
  }
}

// ==================== التبويبات ====================
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.onclick = () => {
    document
      .querySelectorAll(".tab-content")
      .forEach((c) => c.classList.add("hidden"));
    document.getElementById(btn.dataset.tab).classList.remove("hidden");

    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove(
        "bg-gradient-to-r",
        "from-indigo-600",
        "to-purple-600",
      );
      b.classList.add("bg-gray-700/50");
    });

    btn.classList.remove("bg-gray-700/50");
    btn.classList.add("bg-gradient-to-r", "from-indigo-600", "to-purple-600");
  };
});

// ==================== عرض التحديات ====================
function renderChallenges() {
  const container = document.getElementById("challenges");
  container.innerHTML = "";

  challenges.forEach((c, i) => {
    if (completed.includes(i)) return;
    const locked = i > completed.length;

    // عدد النجوم
    const starCount = Math.min(3, Math.floor((i + 1) / 5) + 1);
    const stars = "⭐".repeat(starCount);

    const card = document.createElement("div");
    card.className = `bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm text-white p-6 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl border-2 ${locked ? "border-gray-600" : "border-yellow-500/50 hover:border-yellow-400"} cursor-pointer relative overflow-hidden fade-in-up`;

    // تأثير الخلفية
    card.style.animation = `fadeInUp 0.5s ease ${i * 0.1}s both`;

    card.innerHTML = `
      <div class="absolute top-0 right-0 p-3 text-yellow-400 text-xl">
        ${stars}
      </div>
      <div class="absolute top-0 left-0 text-6xl opacity-10 rotate-12">
        🏮
      </div>
      <div class="relative z-10">
        <h3 class="font-bold text-2xl mb-3 text-transparent bg-clip-text bg-gradient-to-l from-yellow-400 to-amber-300 mt-3">
          🌙 اليوم ${i + 1}
        </h3>
        <p class="mb-4 text-lg leading-relaxed">${c}</p>
        <div class="flex justify-between items-center">
          <span class="text-sm text-yellow-300 bg-black/30 px-3 py-1 rounded-full">
            ✨ أجر عظيم
          </span>
          <button ${locked ? "disabled" : ""} 
            onclick="completeChallenge(${i})"
            class="px-6 py-2 rounded-2xl font-bold transition-all duration-300 ${locked ? "bg-gray-600 cursor-not-allowed" : "bg-gradient-to-r from-yellow-500 to-amber-600 text-black hover:from-yellow-600 hover:to-amber-700 hover:scale-105 hover:shadow-2xl border-2 border-yellow-300/50"}">
            ${locked ? "🔒 مقفل" : "✅ تم الإنجاز"}
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  updateUI();
  renderHistory();
}

function completeChallenge(i) {
  if (completed.includes(i)) return;

  completed.push(i);
  history.push({
    task: challenges[i],
    date: new Date().toLocaleDateString("ar-EG"),
    time: new Date().toLocaleTimeString("ar-EG"),
  });
  streak++;

  storage.set(STORAGE_KEYS.COMPLETED, completed);
  storage.set(STORAGE_KEYS.HISTORY, history);
  storage.set(STORAGE_KEYS.STREAK, streak);

  // رسالة نجاح عشوائية
  const messages = [
    { title: "ما شاء الله! 🌙", text: "بارك الله فيك" },
    { title: "تبارك الرحمن! ✨", text: "رفع الله قدرك" },
    { title: "رمضان كريم! 🕌", text: "تقبل الله طاعتك" },
    { title: "أحسنت! 🤲", text: "اللهم بارك له" },
  ];
  const random = messages[Math.floor(Math.random() * messages.length)];

  showRamadanAlert({
    title: random.title,
    text: `✅ تم تسجيل الإنجاز<br><small>${challenges[i]}</small>`,
    withConfetti: completed.length % 5 === 0,
  });

  // تحقق من إكمال كل التحديات
  if (completed.length === challenges.length) {
    setTimeout(() => {
      showRamadanAlert({
        title: "🏆 ألف مبروك!",
        text: "لقد أنجزت كل التحديات خلال رمضان! 🎉",
        withConfetti: true,
      });
    }, 500);
  }

  renderChallenges();
}

// ==================== التحدي الإضافي ====================
function bonusChallenge() {
  const task = bonusTasks[Math.floor(Math.random() * bonusTasks.length)];
  showRamadanAlert({
    title: "🎁 تحدي إضافي",
    text: `
      <div class="text-center">
        <p class="text-2xl mb-4">${task}</p>
      </div>
    `,
    icon: "info",
    confirmText: "🚀 سأفعله إن شاء الله",
  });
}

// ==================== القرآن ====================
function renderQuran() {
  const bar = document.getElementById("quranBar");
  const progress = (quranProgress / 30) * 100;

  document.getElementById("currentJuz").innerHTML =
    quranProgress < 30
      ? `📖 الجزء الحالي: <span class="text-yellow-400 font-bold text-2xl">${quranProgress + 1}</span> من 30`
      : "🎉 ما شاء الله! ختمت المصحف الكريم";

  bar.style.width = progress + "%";

  // نص تشجيعي
  if (quranProgress > 0 && quranProgress < 30) {
    const remaining = 30 - quranProgress;
    document.getElementById("currentJuz").innerHTML +=
      `<br><small class="text-green-300">متبقي ${remaining} أجزاء</small>`;
  }
}

function completeJuz() {
  if (quranProgress < 30) {
    quranProgress++;
    storage.set(STORAGE_KEYS.QURAN_PROGRESS, quranProgress);

    quranHistory.push({
      juz: quranProgress,
      date: new Date().toLocaleDateString("ar-EG"),
    });
    storage.set(STORAGE_KEYS.QURAN_HISTORY, quranHistory);

    // رسائل تحفيزية حسب التقدم
    if (quranProgress % 5 === 0) {
      showRamadanAlert({
        title: "🎉 إنجاز مذهل!",
        text: `لقد أنجزت ${quranProgress} أجزاء! استمر على هذا المنوال الرائع`,
        withConfetti: true,
      });
    } else if (quranProgress === 30) {
      showRamadanAlert({
        title: "🏆 ختمت المصحف!",
        text: `
          اللَّهُمَّ اجعلني من الذين يقرأون القرآن فيزدادون به هدىً ونورًا<br>
          <span class="text-yellow-400">⭐⭐⭐⭐⭐</span>
        `,
        withConfetti: true,
      });
    } else {
      showRamadanAlert({
        title: "ما شاء الله 🤍",
        text: `أنجزت الجزء رقم ${quranProgress}<br>${quranProgress < 25 ? "استمر في التقدم" : "أوشكت على الختمة!"}`,
        icon: "success",
      });
    }

    renderQuran();
    renderHistory();
    updateUI();
  }
}

// ==================== عرض التاريخ ====================
function renderHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  if (history.length > 0) {
    const title1 = document.createElement("li");
    title1.innerHTML = '<span class="text-2xl ml-2">🏆</span> التحديات اليومية';
    title1.className = "font-bold text-xl text-yellow-400 mt-4 mb-2";
    list.appendChild(title1);

    history
      .slice(-10)
      .reverse()
      .forEach((h) => {
        const li = document.createElement("li");
        li.className =
          "bg-gradient-to-r from-emerald-900/50 to-green-900/50 p-3 rounded-2xl border border-yellow-500/30 hover:border-yellow-400 transition-all duration-300";
        li.innerHTML = `
        <div class="flex justify-between items-center">
          <span>${h.task}</span>
          <span class="text-sm text-yellow-300">${h.date}</span>
        </div>
      `;
        list.appendChild(li);
      });
  }

  if (quranHistory.length > 0) {
    const title2 = document.createElement("li");
    title2.innerHTML = '<span class="text-2xl ml-2">📖</span> ختم المصحف';
    title2.className = "font-bold text-xl text-yellow-400 mt-6 mb-2";
    list.appendChild(title2);

    quranHistory
      .slice(-10)
      .reverse()
      .forEach((h) => {
        const li = document.createElement("li");
        li.className =
          "bg-gradient-to-r from-blue-900/50 to-indigo-900/50 p-3 rounded-2xl border border-yellow-500/30";
        li.innerHTML = `
        <div class="flex justify-between items-center">
          <span>جزء ${h.juz}</span>
          <span class="text-sm text-yellow-300">${h.date}</span>
        </div>
      `;
        list.appendChild(li);
      });
  }

  if (history.length === 0 && quranHistory.length === 0) {
    const li = document.createElement("li");
    li.className = "text-center text-gray-400 p-8";
    li.innerHTML = "✨ لا توجد إنجازات بعد... ابدأ رحلتك الآن ✨";
    list.appendChild(li);
  }

  document.getElementById("totalCompleted").innerText = completed.length;
  document.getElementById("percentage").innerText = Math.round(
    (completed.length / 30) * 100,
  );
}

// ==================== المسابقة ====================
function shuffleQuestions() {
  shuffledQuestions = [...quizQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10); // نأخذ 10 أسئلة عشوائية

  currentQuestionIndex = 0;
  score = 0;
}

function showQuestion() {
  if (currentQuestionIndex >= shuffledQuestions.length) {
    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    let message = "";
    let stars = "";

    if (percentage === 100) {
      message = "🎉 ممتاز! إجابة كاملة!";
      stars = "⭐⭐⭐⭐⭐";
    } else if (percentage >= 80) {
      message = "🌟 أداء رائع!";
      stars = "⭐⭐⭐⭐";
    } else if (percentage >= 60) {
      message = "📚 جيد جداً، استمر!";
      stars = "⭐⭐⭐";
    } else {
      message = "💪 لا بأس، حاول مرة أخرى";
      stars = "⭐⭐";
    }

    showRamadanAlert({
      title: "✨ انتهت الأسئلة!",
      text: `
        <div class="text-center">
          <div class="text-7xl mb-4">${score} / ${shuffledQuestions.length}</div>
          <div class="text-3xl mb-4">${stars}</div>
          <div class="text-xl text-yellow-400">${message}</div>
        </div>
      `,
      confirmText: "🔄 إعادة المحاولة",
      withConfetti: percentage === 100,
    }).then(() => {
      shuffleQuestions();
      showQuestion();
    });
    return;
  }

  const question = shuffledQuestions[currentQuestionIndex];
  document.getElementById("quizQuestion").innerHTML = `
    <span class="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm ml-2">${currentQuestionIndex + 1}/${shuffledQuestions.length}</span>
    ${question.q}
  `;

  const optionsDiv = document.getElementById("quizOptions");
  optionsDiv.innerHTML = "";

  question.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className =
      "bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-yellow-600 hover:scale-105 transition-all duration-300 border-2 border-white/30 shadow-lg";

    btn.textContent = opt;

    btn.onclick = () => {
      const isCorrect = opt === question.answer;
      if (isCorrect) score++;

      showRamadanAlert({
        title: isCorrect ? "✅ إجابة صحيحة!" : "❌ إجابة خاطئة",
        text: isCorrect
          ? "أحسنت! بارك الله فيك 👏"
          : `الإجابة الصحيحة: <span class="text-yellow-400 font-bold">${question.answer}</span>`,
        icon: isCorrect ? "success" : "error",
        confirmText: "➜ التالي",
      }).then(() => {
        currentQuestionIndex++;
        showQuestion();
      });
    };

    optionsDiv.appendChild(btn);
  });
}

// ==================== زر العودة للأعلى ====================
const backToTopBtn = document.getElementById("backToTop");
window.onscroll = () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove("opacity-0", "invisible");
    backToTopBtn.classList.add("opacity-100", "visible");
  } else {
    backToTopBtn.classList.add("opacity-0", "invisible");
    backToTopBtn.classList.remove("opacity-100", "visible");
  }
};

backToTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// ==================== التهيئة ====================
window.onload = function () {
  // عرض آية اليوم
  showVersePopup();
  // عرض السنة في الفوتر
  document.getElementById("year").innerText = new Date().getFullYear();
  // تحميل البيانات
  renderChallenges();
  renderQuran();
  renderHistory();
  // تجهيز المسابقة
  shuffleQuestions();
  showQuestion();
};
