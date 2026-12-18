const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    if (link.dataset.view === "progress") showToast("Natijalaringiz ajoyib! Davom eting.");
    if (link.dataset.view === "games") document.querySelector(".games-section").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("allGamesBtn").addEventListener("click", () => {
  document.querySelector(".games-section").scrollIntoView({ behavior: "smooth" });
  showToast("Hammasi tayyor — o'yinni tanlang!");
});

document.getElementById("continueBtn").addEventListener("click", () => openQuiz("math"));

const questions = {
  math: [
    { text: "12 + 8 nechiga teng?", answers: ["18", "20", "22", "24"], correct: 1 },
    { text: "6 × 7 nechiga teng?", answers: ["36", "40", "42", "48"], correct: 2 },
    { text: "45 ÷ 5 nechiga teng?", answers: ["7", "8", "9", "10"], correct: 2 },
    { text: "Qaysi son juft?", answers: ["15", "21", "28", "33"], correct: 2 },
    { text: "10 ning yarimi?", answers: ["2", "5", "6", "8"], correct: 1 },
    { text: "25 — 9 nechiga teng?", answers: ["14", "15", "16", "17"], correct: 2 },
    { text: "8 × 3 nechiga teng?", answers: ["21", "22", "24", "26"], correct: 2 },
    { text: "36 ÷ 6 nechiga teng?", answers: ["5", "6", "7", "8"], correct: 1 },
    { text: "Qaysi son toq?", answers: ["16", "20", "27", "30"], correct: 2 },
    { text: "4 ning 3 baravari?", answers: ["7", "10", "12", "14"], correct: 2 },
    { text: "50 + 35 nechiga teng?", answers: ["75", "80", "85", "90"], correct: 2 },
    { text: "Qaysi son 10 dan katta?", answers: ["8", "9", "11", "10"], correct: 2 },
    { text: "18 ÷ 3 qiymatini toping.", answers: ["6", "8", "9", "12"], correct: 0 },
    { text: "7 × 7 nechiga teng?", answers: ["47", "49", "56", "63"], correct: 1 },
    { text: "100 — 25 nechiga teng?", answers: ["65", "70", "75", "80"], correct: 2 }
  ],
  language: [
    { text: "‘Kitob’ so‘zining sinonimi?", answers: ["Daftar", "Asar", "Qalam", "Jurnal"], correct: 1 },
    { text: "Qaysi so‘z fe’l?", answers: ["Tez", "Yurdi", "Katta", "Kitob"], correct: 1 },
    { text: "Qaysi gapda ega Ali?", answers: ["Ali kitob o'qidi", "Kitob stol ustida", "Sariq quyosh", "Katta eshik"], correct: 0 },
    { text: "‘Aql’ga zid ma’noli so‘z?", answers: ["Hikmat", "Ahmoqlik", "Bilim", "Ziyo"], correct: 1 },
    { text: "Kesim nima qiladi?", answers: ["Kimni ko'rsatadi", "Nima qilinishini bildiradi", "Raqamni bildiradi", "Sahifani ko'rsatadi"], correct: 1 },
    { text: "‘Tez’ so‘zi nimani bildiradi?", answers: ["Holat", "Sifat", "Ega", "Kelishik"], correct: 1 },
    { text: "Qaysi so‘z tinish belgisi bilan gap oxirida ishlatiladi?", answers: ["Oq", "Bor", "Bormi?", "Kitob"], correct: 2 },
    { text: "‘Yozdi’ so‘zi qaysi so‘z turkumiga kiradi?", answers: ["Fe’l", "Son", "Olmosh", "Sifat"], correct: 0 },
    { text: "‘Chiroyli’ so‘zining antonimi?", answers: ["Go'zal", "Yoqimli", "Xunuk", "Katta"], correct: 2 },
    { text: "Gapning qaysi bo‘lagi kim? savoliga javob beradi?", answers: ["Kesim", "Ega", "Aniqlovchi", "To‘ldiruvchi"], correct: 1 },
    { text: "‘Maktab’ so‘ziga nechanchi harf keladi?", answers: ["M", "N", "P", "K"], correct: 0 },
    { text: "Qaysi biri ovoz chiqarib o‘qiladigan nutq unsuridir?", answers: ["Harflar", "Tovushlar", "Raqamlar", "Bo‘laklar"], correct: 1 },
    { text: "‘Ular’ qanday so‘z turkumiga kiradi?", answers: ["Olmosh", "Fe’l", "Sifat", "Ravish"], correct: 0 },
    { text: "Ot qanday predmetni bildiradi?", answers: ["Insonni", "Narsani", "Fikrni", "Hammasini"], correct: 3 },
    { text: "Qaysi gap buyruq gapidir?", answers: ["Eshik ochildi.", "Eshikni yoping!", "Eshik katta.", "Qayerda eshik?"], correct: 1 }
  ],
  computer: [
    { text: "Kompyuterning miyasi?", answers: ["Monitor", "Sichqoncha", "Protsessor", "Printer"], correct: 2 },
    { text: "Internetga kirish qurilmasi?", answers: ["Router", "Klaviatura", "Kalonka", "Skanner"], correct: 0 },
    { text: "Faylni qanday saqlaymiz?", answers: ["Ctrl+P", "Ctrl+S", "Ctrl+C", "Ctrl+V"], correct: 1 },
    { text: "Brauzer nima?", answers: ["O'yin", "Tarmoq ko'rish dasturi", "Printer", "Mikrofon"], correct: 1 },
    { text: "Nusxalash tugmalari?", answers: ["Ctrl+C", "Ctrl+S", "Ctrl+O", "Ctrl+Z"], correct: 0 },
    { text: "Nusxadan qo‘yish tugmalari?", answers: ["Ctrl+V", "Ctrl+X", "Ctrl+P", "Ctrl+N"], correct: 0 },
    { text: "Qaysi qurilma chop etadi?", answers: ["Printer", "Monitor", "Sichqoncha", "Router"], correct: 0 },
    { text: "Qaysi qurilma ma’lumot kiritadi?", answers: ["Klaviatura", "Monitor", "Printer", "Kalonka"], correct: 0 },
    { text: "Algoritm nima?", answers: ["Tartibli ko'rsatmalar", "Monitor turi", "Virus", "Fayl nomi"], correct: 0 },
    { text: "Virusdan himoya qiladi?", answers: ["Antivirus", "Brauzer", "Printer", "Sichqoncha"], correct: 0 },
    { text: "Qaysi belgi elektron pochta ichida bo‘ladi?", answers: ["@", "#", "&", "*"], correct: 0 },
    { text: "Faylni ochish uchun nima qilamiz?", answers: ["Ikki marta bosamiz", "Uni o'chiramiz", "Qayta nomlaymiz", "Yopamiz"], correct: 0 },
    { text: "Parol nimaga kerak?", answers: ["Hisobni himoya qilish", "Ekranni o'chirish", "Musika tinglash", "Printer o'rnatish"], correct: 0 },
    { text: "Qaysi biri dasturlash tili?", answers: ["Python", "Word", "Excel", "Paint"], correct: 0 },
    { text: "Ma’lumotni uzoqqa uzatish uchun nima kerak?", answers: ["Internet", "Printer", "Skanner", "Kalonka"], correct: 0 }
  ]
};

const names = { math: "Matematika", language: "Ona tili", computer: "Informatika" };
let currentGame = "math";
let questionIndex = 0;
let score = 0;
let locked = false;
let selectedQuestions = [];

const modal = document.getElementById("gameModal");
const quizCategory = document.getElementById("quizCategory");
const quizScore = document.getElementById("quizScore");
const quizTitle = document.getElementById("quizTitle");
const answersEl = document.getElementById("answers");

function openQuiz(game) {
  currentGame = game;
  questionIndex = 0;
  score = 0;
  locked = false;
  const bank = questions[game];
  let previous = JSON.parse(sessionStorage.getItem(`aqlliPrevious_${game}`) || "[]");
  let available = bank.filter((item) => !previous.includes(item.text));
  if (available.length < 5) {
    previous = [];
    available = [...bank];
  }
  for (let i = available.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [available[i], available[j]] = [available[j], available[i]];
  }
  selectedQuestions = available.slice(0, 5);
  sessionStorage.setItem(`aqlliPrevious_${game}`, JSON.stringify(selectedQuestions.map((item) => item.text)));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  renderQuestion();
}

function renderQuestion() {
  const list = selectedQuestions;
  if (questionIndex >= list.length) {
    quizCategory.textContent = names[currentGame];
    quizScore.textContent = `${list.length}/${list.length}`;
    quizTitle.textContent = `Ajoyib! ${score} ta to'g'ri javob`;
    answersEl.innerHTML = "";
    const again = document.createElement("button");
    again.className = "answer";
    again.textContent = "Yana o'ynash";
    again.onclick = () => openQuiz(currentGame);
    answersEl.appendChild(again);
    if (score >= 3) {
      document.getElementById("starCount").textContent = (1250 + score * 10).toLocaleString("uz-UZ");
      document.getElementById("finishedCount").textContent = "25";
    }
    return;
  }

  const question = list[questionIndex];
  locked = false;
  quizCategory.textContent = names[currentGame];
  quizScore.textContent = `${questionIndex + 1}/${list.length}`;
  quizTitle.textContent = question.text;
  answersEl.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.onclick = () => chooseAnswer(index, button);
    answersEl.appendChild(button);
  });
}

function chooseAnswer(index, button) {
  if (locked) return;
  locked = true;
  const question = selectedQuestions[questionIndex];
  const buttons = [...answersEl.querySelectorAll(".answer")];
  if (index === question.correct) button.classList.add("correct");
  else {
    button.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
  }
  if (index === question.correct) score++;
  setTimeout(() => {
    questionIndex++;
    renderQuestion();
  }, 650);
}

document.querySelectorAll(".play-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    openQuiz(button.dataset.game);
  });
});

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("dblclick", () => openQuiz(card.dataset.game));
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});
document.querySelector("#gameModal .modal-backdrop").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

const profileModal = document.getElementById("profileModal");
const guestView = document.getElementById("guestView");
const userView = document.getElementById("userView");
const subscriptionStatus = document.getElementById("subscriptionStatus");
const subscribeBtn = document.getElementById("subscribeBtn");

function getProfile() {
  return JSON.parse(localStorage.getItem("aqlliProfile") || "null");
}

function saveProfile(profile) {
  localStorage.setItem("aqlliProfile", JSON.stringify(profile));
}

function renderProfile() {
  const profile = getProfile();
  if (profile) {
    guestView.hidden = true;
    userView.hidden = false;
    document.getElementById("profileName").textContent = profile.name;
    document.getElementById("profileEmail").textContent = profile.email;
    document.querySelector(".avatar span").textContent = profile.initials;
    document.querySelector(".profile-avatar-large").textContent = profile.initials;
    if (profile.subscribed) {
      subscriptionStatus.textContent = "Premium — $1 / oy";
      subscribeBtn.textContent = "Premium faol";
      subscribeBtn.classList.add("active");
    } else {
      subscriptionStatus.textContent = "Bepul rejada";
      subscribeBtn.textContent = "$1 / oy — Premiumga o'tish";
      subscribeBtn.classList.remove("active");
    }
  } else {
    guestView.hidden = false;
    userView.hidden = true;
  }
}

document.querySelector(".avatar").addEventListener("click", () => {
  renderProfile();
  profileModal.classList.add("open");
  profileModal.setAttribute("aria-hidden", "false");
});

document.getElementById("googleSignIn").addEventListener("click", () => {
  saveProfile({ name: "Azizbek", email: "azizbek@gmail.com", initials: "AZ", subscribed: false });
  renderProfile();
  showToast("Google hisobi ulandi");
});

subscribeBtn.addEventListener("click", () => {
  const profile = getProfile();
  if (!profile) return;
  if (profile.subscribed) {
    showToast("Premium obunang faol");
    return;
  }
  profile.subscribed = true;
  saveProfile(profile);
  renderProfile();
  showToast("Premium obuna faollashtirildi");
});

document.getElementById("signOutBtn").addEventListener("click", () => {
  localStorage.removeItem("aqlliProfile");
  document.querySelector(".avatar span").textContent = "AZ";
  renderProfile();
  showToast("Hisobdan chiqdingiz");
});

document.getElementById("closeProfile").addEventListener("click", () => {
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
});
document.querySelector("[data-close-profile]").addEventListener("click", () => {
  profileModal.classList.remove("open");
  profileModal.setAttribute("aria-hidden", "true");
});

renderProfile();

const lessons = {
  math: {
    category: "Matematika",
    title: "Ko'paytirish jadvali",
    lead: "Ko'paytirish — bir xil sonlarni bir necha marta qo'shishning qisqa usuli.",
    example: "6 × 4 = 6 + 6 + 6 + 6 = 24",
    tips: [
      "<strong>Ko'paytiruvchilar o'rnini almashtirish mumkin:</strong> 3 × 5 = 5 × 3.",
      "<strong>1 ga ko'paytirsangiz:</strong> son o'zgarmaydi.",
      "<strong>0 ga ko'paytirsangiz:</strong> natija 0 bo'ladi."
    ],
    game: "math"
  },
  grammar: {
    category: "Ona tili · Grammatika",
    title: "Gap va uning asosiy bo'laklari",
    lead: "Gap kim yoki nima haqida gapirganda ega va u qanday ish bajarsa kesim yordamida tushunamiz.",
    example: "Ali kitob o'qiydi.<br><strong>Ega:</strong> Ali (kim?)<br><strong>Kesim:</strong> o'qiydi (nima qilyapti?)",
    tips: [
      "<strong>Ega</strong> kim? yoki nima? so'rog'iga javob beradi.",
      "<strong>Kesim</strong> nima qildi?, nima qilyapti?, nima qiladi? kabi savollarga javob beradi.",
      "<strong>So'z tartibi:</strong> Gapdagi so'zlar ma'noga mos va bog'liq bo'lishi kerak."
    ],
    game: "language"
  },
  computer: {
    category: "Informatika",
    title: "Kompyuterning asosiy qismlari",
    lead: "Kompyuter — ma'lumotni qabul qiluvchi, qayta ishlovchi, saqlovchi va natijani ko'rsatib beruvchi qurilma.",
    example: "Foydalanuvchi → kiritish qurilmasi → protsessor → xotira → monitor",
    tips: [
      "<strong>Protsessor</strong> barcha hisob-kitob va boshqaruv ishlarini bajaradi.",
      "<strong>Operativ xotira</strong> ish vaqtida ma'lumotni tez saqlaydi.",
      "<strong>Monitor</strong> natijani ekranda ko'rsatadi.",
      "<strong>Klaviatura va sichqoncha</strong> ma'lumot kiritish uchun xizmat qiladi."
    ],
    game: "computer"
  }
};

const lessonModal = document.getElementById("lessonModal");
let selectedLessonGame = "math";

function openLesson(key) {
  const lesson = lessons[key];
  if (!lesson) return;
  selectedLessonGame = lesson.game;
  document.getElementById("lessonKicker").textContent = lesson.category;
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonLead").textContent = lesson.lead;
  document.getElementById("lessonExample").innerHTML = lesson.example;
  document.getElementById("lessonTips").innerHTML = lesson.tips
    .map((tip) => `<div class="lesson-tip">${tip}</div>`)
    .join("");
  lessonModal.classList.add("open");
  lessonModal.setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".lesson-btn").forEach((button) => {
  button.addEventListener("click", () => openLesson(button.dataset.lesson));
});

function closeLessonModal() {
  lessonModal.classList.remove("open");
  lessonModal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeLesson").addEventListener("click", closeLessonModal);
document.querySelector("[data-close-lesson]").addEventListener("click", closeLessonModal);
document.getElementById("lessonPractice").addEventListener("click", () => {
  closeLessonModal();
  openQuiz(selectedLessonGame);
});
