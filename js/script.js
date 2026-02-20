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
const bonusTasks = [
  "اذكر الله 200 مرة الآن",
  "اشكر الله على نعمه الكثيرة",
  "قراءة جزئين كاملين خلال يوم",
  "تخصيص 15 دقيقة تدبر فقط",
  "ادعي لنفسك و لمن حولك بكل خير",
];

let completed = JSON.parse(localStorage.getItem("completed")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];
let streak = JSON.parse(localStorage.getItem("streak")) || 0;
let quranProgress = localStorage.getItem("quranProgress")
  ? parseInt(localStorage.getItem("quranProgress"))
  : 0;
let quranHistory = JSON.parse(localStorage.getItem("quranHistory")) || [];

/* ================= QUIZ ================= */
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
    q: "ما اسم صيام التطوع له أجر في رمضان؟",
    options: ["النافلة", "الفرض", "الوتر", "التراويح"],
    answer: "النافلة",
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

let currentQuizIndex = 0;
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

/* ================= UPDATE UI ================= */
function updateUI() {
  const points = completed.length + quranProgress;
  document.getElementById("points").innerText = points;

  const level = Math.floor(points / 10) + 1;
  document.getElementById("level").innerText = level;

  let badge = "🌱 مبتدئ";
  if (level >= 2) badge = "🌿 متوسط";
  if (level >= 4) badge = "🌳 متقدم";
  if (level >= 6) badge = "🏆 محترف";
  document.getElementById("badge").innerText = badge;

  document.getElementById("streak").innerText = streak;

  const messages = [
    "استمر على هذا الأداء الرائع! ✨",
    "ما شاء الله! 🌙",
    "أنت قريب من الإنجاز الكامل! 🔥",
    "حافظ على التقدم يوميًا 💪",
  ];
  document.getElementById("motivationalMessage").innerText =
    messages[Math.floor(Math.random() * messages.length)];

  const bar = document.getElementById("progressBar");
  bar.style.width = Math.min((completed.length / 30) * 100, 100) + "%";
}

/* ================= VERSE POPUP ================= */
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

    Swal.fire({
      title: " آية اليوم 🌙",
      html: `
        <div style="font-size:18px; line-height:1.8">
          ﴿ ${verseText} ﴾
          <br><br>
          <small>${surahName} - آية ${ayahNumber}</small>
        </div>
      `,
      confirmButtonText: "تدبرتها 🤍",
      allowOutsideClick: false,
    });
  } catch (error) {
    console.error("Error fetching verse:", error);
  }
}

/* ================= TABS ================= */
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.onclick = () => {
    document
      .querySelectorAll(".tab-content")
      .forEach((c) => c.classList.add("hidden"));
    document.getElementById(btn.dataset.tab).classList.remove("hidden");
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("bg-indigo-600"));
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.add("bg-gray-400"));
    btn.classList.remove("bg-gray-400");
    btn.classList.add("bg-indigo-600");
  };
});

/* ================= CHALLENGES ================= */
function renderChallenges() {
  const container = document.getElementById("challenges");
  container.innerHTML = "";
  challenges.forEach((c, i) => {
    if (completed.includes(i)) return;
    const locked = i > completed.length;
    const card = document.createElement("div");
    card.className =
      "bg-white text-black p-4 rounded-xl shadow transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:bg-indigo-100 cursor-pointer";
    card.innerHTML = `
      <h3 class="font-bold mb-2">اليوم ${i + 1}</h3>
      <p class="mb-3">${c}</p>
      <button ${locked ? "disabled" : ""} 
        onclick="completeChallenge(${i})"
        class="px-3 py-1 rounded font-bold transition transform duration-200 ${locked ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105"}">
        ${locked ? "🔒 مقفل" : "تم الإنجاز"}
      </button>`;
    container.appendChild(card);
  });
  updateUI();
  renderHistory();
}

function completeChallenge(i) {
  if (completed.includes(i)) return;
  completed.push(i);
  history.push({ task: challenges[i], date: new Date().toLocaleDateString() });
  streak++;
  localStorage.setItem("completed", JSON.stringify(completed));
  localStorage.setItem("history", JSON.stringify(history));
  localStorage.setItem("streak", JSON.stringify(streak));

  Swal.fire("ما شاء الله! 🌙", "تم تسجيل الإنجاز", "success");

  // 🎯 تحقق إذا تم إنهاء آخر تحدي
  if (completed.length === challenges.length) {
    Swal.fire({
      title: "🏆 ألف مبروك!",
      text: "لقد أنجزت كل التحديات خلال رمضان!",
      icon: "success",
      confirmButtonText: "الحمد لله",
      background: "#FFD700",
      color: "#000",
    });
    confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 } });
  }

  renderChallenges(); // تحديث واجهة التحديات مباشرة
}

/* ================= BONUS ================= */
function bonusChallenge() {
  const task = bonusTasks[Math.floor(Math.random() * bonusTasks.length)];
  Swal.fire("🎁 تحدي إضافي", task, "info");
}

/* ================= QURAN ================= */
function renderQuran() {
  const bar = document.getElementById("quranBar");
  document.getElementById("currentJuz").innerText =
    quranProgress < 30
      ? `جزء اليوم: ${quranProgress + 1}`
      : "🎉 ما شاء الله! ختمت المصحف , اللَّهُمَّ اجعلني من الذين يقرأون القرآن فيزدادون به هدىً ونورًا، واجعل قراءتي للقرآن نورًا لي في قبري وشفاعة لي يوم القيامة، وارزقني العمل به وتدبره واجعله لي ذخراً يوم لا ينفع مال ولا بنون، اللهم اجعل ختمي للقرآن مقبولًا وذخرًا لي عندك";

  bar.style.width = (quranProgress / 30) * 100 + "%";
}

function completeJuz() {
  if (quranProgress < 30) {
    quranProgress++;
    localStorage.setItem("quranProgress", quranProgress);

    quranHistory.push({
      juz: quranProgress,
      date: new Date().toLocaleDateString(),
    });
    localStorage.setItem("quranHistory", JSON.stringify(quranHistory));

    if (quranProgress % 5 === 0) {
      Swal.fire({
        title: "🎉 إنجاز مذهل!",
        html: `لقد أنجزت ${quranProgress} أجزاء!`,
        icon: "success",
        confirmButtonText: "الحمد لله",
        background: "#FFD700",
        color: "#000",
      });
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } else {
      Swal.fire({
        title: "ما شاء الله 🤍",
        text: `أنجزت الجزء رقم ${quranProgress}`,
        icon: "success",
        confirmButtonText: "الحمد لله",
      });
    }

    if (quranProgress === 30) {
      Swal.fire({
        title: "🏆 ختمت المصحف!",
        text: "اللَّهُمَّ اجعلني من الذين يقرأون القرآن فيزدادون به هدىً ونورًا، واجعل قراءتي للقرآن نورًا لي في قبري وشفاعة لي يوم القيامة، وارزقني العمل به وتدبره واجعله لي ذخراً يوم لا ينفع مال ولا بنون، اللهم اجعل ختمي للقرآن مقبولًا وذخرًا لي عندك",
        icon: "success",
        confirmButtonText: "الحمد لله",
      });
      confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 } });
    }

    renderQuran();
    renderHistory();
    updateUI();
  }
}

/* ================= HISTORY ================= */
function renderHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  if (history.length > 0) {
    const title1 = document.createElement("li");
    title1.textContent = "🏆 التحديات اليومية";
    title1.className = "font-bold mt-2";
    list.appendChild(title1);
    history.forEach((h) => {
      const li = document.createElement("li");
      li.className = "bg-green-500/20 p-2 rounded";
      li.textContent = `${h.task} - ${h.date}`;
      list.appendChild(li);
    });
  }

  if (quranHistory.length > 0) {
    const title2 = document.createElement("li");
    title2.textContent = "📖 ختم المصحف";
    title2.className = "font-bold mt-4";
    list.appendChild(title2);
    quranHistory.forEach((h) => {
      const li = document.createElement("li");
      li.className = "bg-blue-500/20 p-2 rounded";
      li.textContent = `جزء ${h.juz} - ${h.date}`;
      list.appendChild(li);
    });
  }

  document.getElementById("totalCompleted").innerText = completed.length;
  document.getElementById("percentage").innerText = Math.round(
    (completed.length / 30) * 100,
  );
}

/* ================= QUIZ ================= */
function showQuestion() {
  // أول شي نتأكد إذا خلصت الأسئلة
  if (currentQuestionIndex >= shuffledQuestions.length) {
    Swal.fire({
      title: "🎉 انتهت الأسئلة!",
      text: `نتيجتك: ${score} / ${shuffledQuestions.length}`,
      icon: "success",
      confirmButtonText: "إعادة المحاولة",
    }).then(() => {
      shuffleQuestions();
      showQuestion();
    });
    return;
  }

  const question = shuffledQuestions[currentQuestionIndex];

  document.getElementById("quizQuestion").textContent = question.q;

  const optionsDiv = document.getElementById("quizOptions");
  optionsDiv.innerHTML = "";

  question.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className =
      "bg-yellow-500 text-black px-3 py-2 rounded font-semibold hover:bg-yellow-600 hover:scale-105 transition transform duration-200";

    btn.textContent = opt;

    btn.onclick = () => {
      const isCorrect = opt === question.answer;

      if (isCorrect) score++;

      Swal.fire({
        title: isCorrect ? "✅ صحيح!" : "❌ خطأ!",
        text: isCorrect
          ? "أحسنت الإجابة 👏"
          : `الإجابة الصحيحة: ${question.answer}`,
        icon: isCorrect ? "success" : "error",
        confirmButtonText: "السؤال التالي ➜",
      }).then(() => {
        currentQuestionIndex++; // نزيد المؤشر
        showQuestion(); // نعرض التالي
      });
    };

    optionsDiv.appendChild(btn);
  });
}
function shuffleQuestions() {
  shuffledQuestions = [...quizQuestions];

  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledQuestions[i], shuffledQuestions[j]] = [
      shuffledQuestions[j],
      shuffledQuestions[i],
    ];
  }

  currentQuestionIndex = 0;
  score = 0;
}

document.getElementById("nextBtn").addEventListener("click", () => {
  currentQuizIndex = Math.floor(Math.random() * quizQuestions.length);
  showQuestion();
});

const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove("opacity-0", "invisible");
    backToTopBtn.classList.add("opacity-100");
  } else {
    backToTopBtn.classList.add("opacity-0", "invisible");
    backToTopBtn.classList.remove("opacity-100");
  }
});

backToTopBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

/* ================= INIT ================= */
window.onload = function () {
  showVersePopup();
  renderChallenges();
  renderQuran();
  renderHistory();
  shuffleQuestions();
  showQuestion();
};
