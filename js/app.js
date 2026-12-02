/* =========================================================================
   Новостройки Еревана — интерактивный тест (режим «по картинкам»).
   Зависит от js/questions.js (COMPLEXES, buildQuestionBank, buildPhotoOnlyBank, shuffle).
   ========================================================================= */

(function () {
  "use strict";

  const state = {
    bank: [],
    quiz: [],
    index: 0,
    correct: 0,
    wrong: 0,
    answered: false,
    startTime: 0,
    timerId: null,
    mistakes: [],
    settings: { count: 10, mode: "photo" }
  };

  const $ = (sel) => document.querySelector(sel);
  const screens = {
    start: $("#startScreen"),
    quiz: $("#quizScreen"),
    result: $("#resultScreen")
  };

  const el = {
    totalQuestions: $("#totalQuestions"),
    modeGroup: $("#modeGroup"),
    countGroup: $("#countGroup"),
    startBtn: $("#startBtn"),

    qCounter: $("#qCounter"),
    scoreLive: $("#scoreLive"),
    progressFill: $("#progressFill"),
    qMode: $("#qMode"),
    qCategory: $("#qCategory"),
    qText: $("#qText"),
    qImageWrap: $("#qImageWrap"),
    qImage: $("#qImage"),
    answersWrap: $("#answersWrap"),
    feedback: $("#feedback"),
    nextBtn: $("#nextBtn"),

    scorePercent: $("#scorePercent"),
    scoreFraction: $("#scoreFraction"),
    rCorrect: $("#rCorrect"),
    rWrong: $("#rWrong"),
    rTime: $("#rTime"),
    rAccuracy: $("#rAccuracy"),
    mistakesBlock: $("#mistakesBlock"),
    mistakesList: $("#mistakesList"),
    retryMistakesBtn: $("#retryMistakesBtn"),
    newTestBtn: $("#newTestBtn"),
    backHomeBtn: $("#backHomeBtn"),

    copyLinkBtn: $("#copyLinkBtn"),
    year: $("#year")
  };

  const MODE_LABELS = {
    photo: "📷 Тест по картинкам",
    developer: "🏗 Застройщик",
    district: "📍 Район",
    address: "📍 Адрес",
    price: "💰 Стоимость",
    installment: "📆 Рассрочка",
    floors: "🏢 Этажность",
    parking: "🅿️ Парковка",
    deadline: "📅 Сроки сдачи",
    description: "📝 По описанию",
    area: "📐 Площади",
    mixed: "🎯 Все категории"
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pickRandom(arr, n) {
    const copy = shuffle(arr);
    return n === "all" ? copy : copy.slice(0, Math.min(n, copy.length));
  }

  function formatTime(ms) {
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function initSettings() {
    el.countGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      el.countGroup.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      const val = btn.dataset.count;
      state.settings.count = val === "all" ? "all" : parseInt(val, 10);
    });

    el.modeGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      el.modeGroup.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      state.settings.mode = btn.dataset.mode;
    });
  }

  function ensureBank() {
    if (state.bank && state.bank.length > 0) return true;
    if (typeof buildQuestionBank !== "function") {
      alert("Ошибка: не найдена buildQuestionBank в js/questions.js");
      return false;
    }
    state.bank = buildQuestionBank();
    return true;
  }

  function getPool() {
    if (state.settings.mode === "photo") {
      if (typeof buildPhotoOnlyBank === "function") {
        return buildPhotoOnlyBank();
      }
      return state.bank.filter((q) => q.mode === "photo");
    }
    return state.bank;
  }

  function startTest() {
    if (!ensureBank()) return;
    const pool = getPool();
    if (pool.length === 0) {
      alert("Для выбранного режима нет вопросов.");
      return;
    }
    const count = state.settings.count === "all" ? pool.length : state.settings.count;
    const picked = pickRandom(pool, count);

    state.quiz = picked.map((q) => {
      const answers = q.answers.map((a, i) => ({ text: a.text, correct: a.correct, _orig: i }));
      for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[j]] = [answers[j], answers[i]];
      }
      return { ...q, answers };
    });

    state.index = 0;
    state.correct = 0;
    state.wrong = 0;
    state.mistakes = [];
    state.startTime = Date.now();

    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.quiz[state.index];
    if (!q) return finishTest();

    state.answered = false;
    el.nextBtn.disabled = true;
    el.nextBtn.textContent =
      state.index === state.quiz.length - 1 ? "Показать результат →" : "Следующий вопрос →";

    el.qCounter.textContent = `Вопрос ${state.index + 1} / ${state.quiz.length}`;
    el.scoreLive.textContent = `Правильно: ${state.correct}`;
    el.progressFill.style.width = `${(state.index / state.quiz.length) * 100}%`;

    // Режим + категория
    if (el.qMode) {
      el.qMode.textContent = MODE_LABELS[q.mode] || MODE_LABELS[q.category] || "Вопрос";
    }
    if (el.qCategory) el.qCategory.textContent = q.category || "Вопрос";

    el.qText.textContent = q.text;

    if (q.image) {
      el.qImage.src = q.image;
      el.qImage.alt = q.imageAlt || "Изображение ЖК";
      el.qImageWrap.classList.remove("hidden");
    } else {
      el.qImageWrap.classList.add("hidden");
      el.qImage.removeAttribute("src");
    }

    el.answersWrap.innerHTML = "";
    q.answers.forEach((a, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer";
      btn.dataset.index = i;

      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = String.fromCharCode(65 + i);

      const txt = document.createElement("span");
      txt.textContent = a.text;

      btn.appendChild(letter);
      btn.appendChild(txt);
      btn.addEventListener("click", () => handleAnswer(i));
      el.answersWrap.appendChild(btn);
    });

    el.feedback.classList.add("hidden");
    el.feedback.className = "feedback hidden";
    el.feedback.textContent = "";
  }

  function handleAnswer(chosenIdx) {
    if (state.answered) return;
    state.answered = true;

    const q = state.quiz[state.index];
    const buttons = el.answersWrap.querySelectorAll(".answer");
    const chosen = q.answers[chosenIdx];
    const correctIdx = q.answers.findIndex((a) => a.correct);

    buttons.forEach((b) => (b.disabled = true));
    buttons[correctIdx].classList.add("correct");

    if (chosen.correct) {
      state.correct++;
      el.feedback.className = "feedback ok";
      el.feedback.textContent = "Верно!";
    } else {
      state.wrong++;
      buttons[chosenIdx].classList.add("wrong");
      el.feedback.className = "feedback err";
      const correctText = q.answers[correctIdx].text;
      el.feedback.textContent = `Неверно. Правильный ответ: ${correctText}`;
      state.mistakes.push({ question: q, chosenText: chosen.text, correctText });
    }

    el.scoreLive.textContent = `Правильно: ${state.correct}`;
    el.feedback.classList.remove("hidden");
    el.nextBtn.disabled = false;
    el.progressFill.style.width = `${((state.index + 1) / state.quiz.length) * 100}%`;
  }

  function nextQuestion() {
    if (!state.answered) return;
    state.index++;
    if (state.index >= state.quiz.length) finishTest();
    else renderQuestion();
  }

  function finishTest() {
    const elapsed = Date.now() - state.startTime;
    const total = state.quiz.length;
    const percent = total ? Math.round((state.correct / total) * 100) : 0;

    el.scorePercent.textContent = `${percent}%`;
    el.scoreFraction.textContent = `${state.correct} / ${total}`;
    const deg = (percent / 100) * 360;
    el.scorePercent.parentElement.style.background =
      `conic-gradient(var(--gold) ${deg}deg, var(--bg-2) ${deg}deg)`;

    el.rCorrect.textContent = state.correct;
    el.rWrong.textContent = state.wrong;
    el.rTime.textContent = formatTime(elapsed);
    el.rAccuracy.textContent = `${percent}%`;

    if (state.mistakes.length > 0) {
      el.mistakesBlock.classList.remove("hidden");
      el.retryMistakesBtn.classList.remove("hidden");
      el.mistakesList.innerHTML = "";
      state.mistakes.forEach((m, i) => {
        const item = document.createElement("div");
        item.className = "mistake-item";
        item.innerHTML = `
          <div class="q">${i + 1}. ${escapeHtml(m.question.text)}</div>
          <div class="a-wrong">Ваш ответ: ${escapeHtml(m.chosenText)}</div>
          <div class="a-correct">Правильно: ${escapeHtml(m.correctText)}</div>
        `;
        el.mistakesList.appendChild(item);
      });
    } else {
      el.mistakesBlock.classList.add("hidden");
      el.retryMistakesBtn.classList.add("hidden");
    }

    showScreen("result");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function retryMistakes() {
    if (!state.mistakes.length) return;
    const seen = new Set();
    const questions = [];
    state.mistakes.forEach((m) => {
      const key = m.question.text;
      if (!seen.has(key)) {
        seen.add(key);
        questions.push(JSON.parse(JSON.stringify(m.question)));
      }
    });
    state.quiz = questions;
    state.index = 0;
    state.correct = 0;
    state.wrong = 0;
    state.mistakes = [];
    state.startTime = Date.now();
    showScreen("quiz");
    renderQuestion();
  }

  async function copyLink() {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      const old = el.copyLinkBtn.textContent;
      el.copyLinkBtn.textContent = "✅ Ссылка скопирована";
      setTimeout(() => (el.copyLinkBtn.textContent = old), 1800);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        el.copyLinkBtn.textContent = "✅ Ссылка скопирована";
      } catch {
        prompt("Скопируйте ссылку вручную:", url);
      }
      document.body.removeChild(ta);
      setTimeout(() => (el.copyLinkBtn.textContent = "🔗 Скопировать ссылку"), 1800);
    }
  }

  function bindEvents() {
    el.startBtn.addEventListener("click", startTest);
    el.nextBtn.addEventListener("click", nextQuestion);
    el.newTestBtn.addEventListener("click", () => {
      showScreen("start");
      startTest();
    });
    el.backHomeBtn.addEventListener("click", () => {
      showScreen("start");
    });
    el.retryMistakesBtn.addEventListener("click", retryMistakes);
    el.copyLinkBtn.addEventListener("click", copyLink);

    document.addEventListener("keydown", (e) => {
      if (!screens.quiz.classList.contains("active")) return;
      if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        const btn = el.answersWrap.querySelectorAll(".answer")[idx];
        if (btn) btn.click();
      }
      if (state.answered && (e.key === "Enter" || e.key === "ArrowRight")) nextQuestion();
    });
  }
  // ---------- Скрытие шапки при скролле ----------
  function initHideHeaderOnScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScrollY = window.scrollY;
    const scrollThreshold = 50; // Чувствительность (через сколько пикселей начинать скрывать)

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      // Если прокрутили вниз больше чем на 50px — скрываем
      if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
        header.classList.add('header-hidden');
      }
      // Если прокручиваем вверх — показываем
      else if (currentScrollY < lastScrollY) {
        header.classList.remove('header-hidden');
      }

      lastScrollY = currentScrollY;
    }, { passive: true }); // passive: true улучшает производительность скролла
  }

  function init() {
    if (el.year) el.year.textContent = new Date().getFullYear();
    initSettings();
    bindEvents();

    // ДОБАВЬТЕ ЭТУ СТРОКУ:
    initHideHeaderOnScroll();

    try {
      if (typeof buildQuestionBank === "function") {
        const bank = buildQuestionBank();
        state.bank = bank;
        if (el.totalQuestions) el.totalQuestions.textContent = bank.length;
      }
    } catch (e) {
      console.warn("Не удалось построить банк вопросов:", e);
    }
  }
  document.addEventListener("DOMContentLoaded", init);
})();
