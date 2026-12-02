/* =========================================================================
   Новостройки Еревана — база данных ЖК и генератор вопросов.
   Режим: тест по картинкам новостроек.
   Застройщики взяты из заголовков слайдов презентации.
   ========================================================================= */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* =========================================================================
   КАРТОЧКИ ЖК (20 комплексов из презентации)
   ========================================================================= */
const COMPLEXES = {
  gyurjyan: {
    name: "Gyurjyan Cascade",
    image: "assets/images/gyurjyan.png",
    district: "Нор-Норк",
    address: "ул. Гюрджян, 14/1",
    price: "от 800 000 драм/м² (25,26,27 — 830 000 драм/м²; 28,30 — от 800 000 драм/м²)",
    installment: "25,26,27: ПВ от 10%, 80% / 10%, срок до 60 мес. 28,30: 10% / 80% / 10%, 50 мес.",
    floors: "9–16 этажей",
    parking: "4 500 000 – 7 500 000",
    deadline: "2028–2030 (ориентир)",
    developer: "ART COMPANY",
    description: "ЖК в Нор-Норке с рассрочкой до 60 месяцев и квартирами 38,7–64,7 м².",
    area: "38,7 – 64,7 м²"
  },
  firdus: {
    name: "Firdus Prime Residence",
    image: "assets/images/firdus.png",
    district: "Кентрон",
    address: "ул. Фирдуси (также ул. Ханджяна 7/2)",
    price: "от 2 150 000 ₽/м²",
    installment: "ПВ от 10%, рассрочка до 42 месяцев",
    floors: "12–17 этажей",
    parking: "уточнить",
    deadline: "12/2029 (корп. 12), 14а — 10/2027, 14б — 12/2028, 10–11 — 04/2028",
    developer: "ART COMPANY",
    description: "Премиальный ЖК в центре Еревана с площадями квартир 49–322 м².",
    area: "49 – 322 м²"
  },
  neo: {
    name: "NEO Residential Complex",
    image: "assets/images/neo.png",
    district: "Малатия-Себастия",
    address: "ул. Кирка Киркоряна, 23/22",
    price: "980 000 драм/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "18 этажей",
    parking: "подземная 8 000 000 – 10 000 000 драм",
    deadline: "IV квартал 2031 года (ориентир)",
    developer: "ARCADA",
    description: "2 корпуса, первые три этажа — бизнес-центры, площади от 45 м².",
    area: "от 45 м²"
  },
  shunch: {
    name: "SHUNCH Residential Complex",
    image: "assets/images/shunch.png",
    district: "Арабкир",
    address: "ул. Комитаса, 38/9",
    price: "от 1 050 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "21 этаж",
    parking: "пока нет",
    deadline: "2031",
    developer: "ARCADA",
    description: "2 корпуса по 21 этажу в Арабкире, площади 60–133 м².",
    area: "60 – 133 м²"
  },
  pullman: {
    name: "Pullman Residences Yerevan",
    image: "assets/images/pullman.png",
    district: "Норк-Мараш",
    address: "ул. Норки Айгинер, 180",
    price: "$4 740 – 5 790 / м²",
    installment: "30% первоначально, погасить за 20 мес",
    floors: "15 надземных + 4 подземных",
    parking: "4 подземных уровня; 15 млн",
    deadline: "2027 год",
    developer: "Pullman",
    description: "Премиальный ЖК с бассейнами, SPA и фитнес-центром в Норк-Мараше.",
    area: "от 2 000 000 млн"
  },
  amanoo: {
    name: "AMANOO",
    image: "assets/images/amanoo.png",
    district: "Норк-Мараш",
    address: "ул. Гарегина Овсепяна, 38/11",
    price: "SARIN: 1 900 000 драм/м²; IVY: 2 100 000 драм/м²",
    installment: "ПВ 30%, 12 мес; сданный — без рассрочки",
    floors: "SARIN: 4–7; IVY: 4–6",
    parking: "16 000 000",
    deadline: "SARIN: конец 2028 года",
    developer: "AMANOO",
    description: "Два проекта: SARIN и IVY (площади 92–410 м²) в Норк-Мараше.",
    area: "92 – 410 м² (IVY)"
  },
  skyline: {
    name: "Skyline",
    image: "assets/images/skyline.png",
    district: "Арабкир",
    address: "ул. Братьев Орбели, 23-29",
    price: "от 1 500 000 ₽/м²",
    installment: "ПВ 20%, 80% до конца сдачи, 24 мес",
    floors: "5 корпусов; до 35 этажей",
    parking: "около 200 мест",
    deadline: "2028 год",
    developer: "RENSHIN",
    description: "Крупный ЖК: открытый и закрытый бассейны, фитнес-центр, ~1500 квартир.",
    area: "уточнить"
  },
  artlife: {
    name: "ARTLIFE KEMPINSKI RESIDENCES",
    image: "assets/images/artlife.png",
    district: "Кентрон",
    address: "ул. Теряна, 107",
    price: "около $7 500 – 7 900 / м²",
    installment: "без рассрочки",
    floors: "4 корпуса; 18 этажей",
    parking: "26 550 000 – 43 000 000",
    deadline: "2026–2027",
    developer: "Renshin",
    description: "Брендовые резиденции Kempinski: ~300 резиденций и 50 апартаментов extended stay.",
    area: "уточнить"
  },
  opus: {
    name: "OPUS RESIDENCES",
    image: "assets/images/opus.png",
    district: "Ереван (ул. Дро)",
    address: "ул. Дро, 11/2",
    price: "от 740 000 – 895 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "3 корпуса; 16 этажей",
    parking: "7 000 000",
    deadline: "2031 (ориентир)",
    developer: "ART CONSTRUCT",
    description: "458 квартир площадью 52,53–142,34 м².",
    area: "52,53 – 142,34 м²"
  },
  address: {
    name: "THE ADDRESS YEREVAN",
    image: "assets/images/address.png",
    district: "Цицернакаберд",
    address: "Цицернакабердское шоссе, 33/3",
    price: "от 980 000 – 1 400 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%; бронь 1 000 000",
    floors: "3 корпуса; 21 этаж",
    parking: "уточнить",
    deadline: "2032 год",
    developer: "ART CONSTRUCT",
    description: "Фитнес-центр, Sky Bar, теннисный корт на крыше, кафе и детский сад.",
    area: "уточнить"
  },
  bedeck_davtashen: {
    name: "BEDECK. Давташен",
    image: "assets/images/bedeck_davtashen.png",
    district: "Давташен",
    address: "ул. Пирумяннер, 13",
    price: "от 650 000 ₽/м²",
    installment: "ПВ 25%, каждые 6 мес по 25%",
    floors: "5 корпусов; 18 этажей",
    parking: "843 места; от 8 000 000",
    deadline: "2027–2028 (ориентир)",
    developer: "Bedeck",
    description: "Площади квартир 59–260 м², 843 парковочных места.",
    area: "59 – 260 м²"
  },
  bedeck_davidbek: {
    name: "Bedeck David Bek",
    image: "assets/images/bedeck_davidbek.png",
    district: "Нор Норк",
    address: "ул. Давида Бека, 105",
    price: "от 410 000 – 510 000 / м²",
    installment: "25% и каждые 6 мес по 25%",
    floors: "10 корпусов; 14–15 этажей",
    parking: "пока не продают",
    deadline: "начало 2028",
    developer: "Bedeck",
    description: "Площади квартир 47–140 м², остались квартиры 70–140 м².",
    area: "47 – 140 м²"
  },
  parkline: {
    name: "Parkline Residence",
    image: "assets/images/parkline.png",
    district: "Арабкир",
    address: "ул. Г. Гапанцяна, 1/10",
    price: "от 410 000 ₽/м²",
    installment: "30% / 40% / 30% — через 6 мес",
    floors: "1 корпус; 16 этажей",
    parking: "6 – 8 млн",
    deadline: "2027–2028 (ориентир)",
    developer: "bedeck",
    description: "Осталась одна квартира 96 м²; площади 54–131 м².",
    area: "54 – 131 м²"
  },
  bedeck_abovyan: {
    name: "Bedeck Abovyan",
    image: "assets/images/bedeck_abovyan.png",
    district: "Абовян",
    address: "г. Абовян, ул. Севани, 4/10",
    price: "500 000 / м²",
    installment: "2 года: ПВ 20%, 20% каждые 6 мес (4 раза)",
    floors: "16 этажей",
    parking: "6 000 000",
    deadline: "2028 год",
    developer: "Bedeck",
    description: "Осталось 2 квартиры 78 и 82 м² на 16 этаже.",
    area: "78 – 82 м²"
  },
  garun: {
    name: "GARUN HILLS",
    image: "assets/images/garun.png",
    district: "Канакер-Зейтун",
    address: "ул. Давида Анхагта, 14/10",
    price: "около 600 000 ₽/м²",
    installment: "30% погасить до марта 2027",
    floors: "около 12 этажей",
    parking: "уточнить",
    deadline: "2027 (ориентир)",
    developer: "ART RESIDENCE",
    description: "Площади квартир 60–180 м².",
    area: "60 – 180 м²"
  },
  clubhouse: {
    name: "CLUBHOUSE",
    image: "assets/images/clubhouse.png",
    district: "Норк-Мараш",
    address: "точный адрес уточнить",
    price: "от 34 м² — 39 000 000",
    installment: "ПВ 10%, погасить за 2 года",
    floors: "уточнить",
    parking: "уточнить",
    deadline: "уже сдано",
    developer: "ART RESIDENCE",
    description: "Сданный ЖК в Норк-Мараше.",
    area: "от 34 м²"
  },
  komitas_park: {
    name: "KOMITAS PARK",
    image: "assets/images/komitas_park.png",
    district: "Арабкир",
    address: "район ул. Грибоедова, Мамиконянца и Тиграняна",
    price: "650 000 / м²",
    installment: "30% первоначалка",
    floors: "уточнить",
    parking: "уточнить",
    deadline: "уточнить",
    developer: "ORD DEVELOPMENT",
    description: "ЖК в районе улиц Грибоедова, Мамиконянца и Тиграняна.",
    area: "уточнить"
  },
  hayview: {
    name: "HAY VIEW Residence",
    image: "assets/images/hayview.png",
    district: "Арабкир",
    address: "ул. Эмина, 23",
    price: "от 680 000 – 960 000 ₽/м²",
    installment: "ПВ от 30%",
    floors: "уточнить",
    parking: "уточнить",
    deadline: "I квартал 2028 года (ориентир)",
    developer: "Hay Develop",
    description: "314 квартир площадью 55,9–98,7 м².",
    area: "55,9 – 98,7 м²"
  },
  new_komitas: {
    name: "NEW KOMITAS",
    image: "assets/images/new_komitas.png",
    district: "Арабкир",
    address: "ул. Овсепа Аргутяна, 15/10",
    price: "от 620 000 – 650 000 /м²",
    installment: "ПВ 20–30%, рассрочка 20–40 мес (по корпусу); A4 — 40 мес/20%, A3,A5 — 36 мес/20%, A2,A6,A7 — 28 мес/30%, A1,A8,A9,A10 — 20 мес/30%",
    floors: "17 этажей; 10 корпусов в комплексе А",
    parking: "подземный; ориентир 7–7,5 млн за место",
    deadline: "июнь 2027 — март 2028 (по корпусу)",
    developer: "METTA GROUP",
    description: "Около 5 га; школа, детский сад, магазины, озеленённая территория и зоны отдыха.",
    area: "уточнить"
  }
};

/* =========================================================================
   ГЕНЕРАТОР ВОПРОСОВ
   ========================================================================= */

function allNames() {
  return Object.values(COMPLEXES).map((c) => c.name);
}

function wrongNames(correctName) {
  const pool = allNames().filter((n) => n !== correctName);
  return shuffle(pool).slice(0, 3);
}

function makeAnswers(correctText, wrongOptions) {
  const answers = [
    { text: correctText, correct: true },
    ...wrongOptions.map((t) => ({ text: t, correct: false }))
  ];
  return shuffle(answers);
}

/* ---------- Главный режим: Угадай ЖК по фотографии ---------- */
function buildPhotoQuestions() {
  const questions = [];
  Object.keys(COMPLEXES).forEach((key) => {
    const c = COMPLEXES[key];
    if (!c.image) return;
    questions.push({
      text: "Что это за новостройка?",
      category: "Угадай по фото",
      mode: "photo",
      image: c.image,
      imageAlt: c.name,
      answers: makeAnswers(c.name, wrongNames(c.name))
    });
  });
  return questions;
}

/* ---------- Определи застройщика ---------- */
function buildDeveloperQuestions() {
  const questions = [];
  const devs = [...new Set(Object.values(COMPLEXES).map((c) => c.developer))]
    .filter((d) => d && d !== "уточнить");

  Object.values(COMPLEXES).forEach((c) => {
    if (!c.developer || c.developer === "уточнить") return;
    const wrongPool = devs.filter((d) => d !== c.developer);
    const wrongs = shuffle(wrongPool).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Кто является застройщиком ЖК «${c.name}»?`,
      category: "Застройщик",
      mode: "developer",
      answers: makeAnswers(c.developer, wrongs)
    });
  });
  return questions;
}

/* ---------- Район и адрес ---------- */
function buildDistrictQuestions() {
  const questions = [];
  const districts = [...new Set(Object.values(COMPLEXES).map((c) => c.district))]
    .filter((d) => d && d !== "уточнить");

  Object.values(COMPLEXES).forEach((c) => {
    if (c.district && c.district !== "уточнить" && districts.length >= 4) {
      const wrongs = shuffle(districts.filter((d) => d !== c.district)).slice(0, 3);
      questions.push({
        text: `В каком районе Еревана находится ЖК «${c.name}»?`,
        category: "Район и адрес",
        mode: "district",
        answers: makeAnswers(c.district, wrongs)
      });
    }
    if (c.address && c.address !== "уточнить" && !c.address.startsWith("точный")) {
      const wrongs = shuffle(
        Object.values(COMPLEXES)
          .filter((x) => x.address && x.address !== c.address && !x.address.startsWith("точный"))
          .map((x) => x.address)
      ).slice(0, 3);
      if (wrongs.length === 3) {
        questions.push({
          text: `По какому адресу расположен ЖК «${c.name}»?`,
          category: "Район и адрес",
          mode: "address",
          answers: makeAnswers(c.address, wrongs)
        });
      }
    }
  });
  return questions;
}

/* ---------- Стоимость ---------- */
function buildPriceQuestions() {
  const questions = [];
  const prices = Object.values(COMPLEXES).map((c) => c.price).filter((p) => p && p !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.price || c.price === "уточнить") return;
    const wrongs = shuffle(prices.filter((p) => p !== c.price)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Какова цена квадратного метра в ЖК «${c.name}»?`,
      category: "Стоимость",
      mode: "price",
      answers: makeAnswers(c.price, wrongs)
    });
  });
  return questions;
}

/* ---------- Рассрочка ---------- */
function buildInstallmentQuestions() {
  const questions = [];
  const installments = Object.values(COMPLEXES).map((c) => c.installment).filter((i) => i && i !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.installment || c.installment === "уточнить") return;
    const wrongs = shuffle(installments.filter((i) => i !== c.installment)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Какие условия рассрочки и первоначального взноса предлагает ЖК «${c.name}»?`,
      category: "Рассрочка",
      mode: "installment",
      answers: makeAnswers(c.installment, wrongs)
    });
  });
  return questions;
}

/* ---------- Этажность ---------- */
function buildFloorsQuestions() {
  const questions = [];
  const floors = Object.values(COMPLEXES).map((c) => c.floors).filter((f) => f && f !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.floors || c.floors === "уточнить") return;
    const wrongs = shuffle(floors.filter((f) => f !== c.floors)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Какова этажность (и количество корпусов) ЖК «${c.name}»?`,
      category: "Этажность",
      mode: "floors",
      answers: makeAnswers(c.floors, wrongs)
    });
  });
  return questions;
}

/* ---------- Парковка ---------- */
function buildParkingQuestions() {
  const questions = [];
  const parkings = Object.values(COMPLEXES).map((c) => c.parking).filter((p) => p && p !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.parking || c.parking === "уточнить") return;
    const wrongs = shuffle(parkings.filter((p) => p !== c.parking)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Что известно о парковке в ЖК «${c.name}»?`,
      category: "Парковка",
      mode: "parking",
      answers: makeAnswers(c.parking, wrongs)
    });
  });
  return questions;
}

/* ---------- Сроки сдачи ---------- */
function buildDeadlineQuestions() {
  const questions = [];
  const deadlines = Object.values(COMPLEXES).map((c) => c.deadline).filter((d) => d && d !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.deadline || c.deadline === "уточнить") return;
    const wrongs = shuffle(deadlines.filter((d) => d !== c.deadline)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Каков ориентировочный срок сдачи ЖК «${c.name}»?`,
      category: "Сроки сдачи",
      mode: "deadline",
      answers: makeAnswers(c.deadline, wrongs)
    });
  });
  return questions;
}

/* ---------- Угадай по описанию ---------- */
function buildDescriptionQuestions() {
  const questions = [];
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.description || c.description.length < 15) return;
    questions.push({
      text: `О каком жилом комплексе идёт речь?\n\n«${c.description}»`,
      category: "Угадай по описанию",
      mode: "description",
      answers: makeAnswers(c.name, wrongNames(c.name))
    });
  });
  return questions;
}

/* ---------- Площади ---------- */
function buildAreaQuestions() {
  const questions = [];
  const areas = Object.values(COMPLEXES).map((c) => c.area).filter((a) => a && a !== "уточнить");
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.area || c.area === "уточнить") return;
    const wrongs = shuffle(areas.filter((a) => a !== c.area)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `Какие площади квартир представлены в ЖК «${c.name}»?`,
      category: "Площади",
      mode: "area",
      answers: makeAnswers(c.area, wrongs)
    });
  });
  return questions;
}

/* =========================================================================
   Сборка банка
   ========================================================================= */
function buildQuestionBank() {
  const bank = [
    ...buildPhotoQuestions(),
    ...buildDeveloperQuestions(),
    ...buildDistrictQuestions(),
    ...buildPriceQuestions(),
    ...buildInstallmentQuestions(),
    ...buildFloorsQuestions(),
    ...buildParkingQuestions(),
    ...buildDeadlineQuestions(),
    ...buildDescriptionQuestions(),
    ...buildAreaQuestions()
  ];
  const seen = new Set();
  return bank.filter((q) => {
    if (seen.has(q.text)) return false;
    seen.add(q.text);
    return true;
  });
}

/* Только фото-вопросы (для отдельного режима) */
function buildPhotoOnlyBank() {
  return buildPhotoQuestions();
}

/* Экспорт */
window.COMPLEXES = COMPLEXES;
window.shuffle = shuffle;
window.buildQuestionBank = buildQuestionBank;
window.buildPhotoOnlyBank = buildPhotoOnlyBank;
window.buildPhotoQuestions = buildPhotoQuestions;
window.buildDeveloperQuestions = buildDeveloperQuestions;
window.buildDistrictQuestions = buildDistrictQuestions;
window.buildPriceQuestions = buildPriceQuestions;
window.buildInstallmentQuestions = buildInstallmentQuestions;
window.buildFloorsQuestions = buildFloorsQuestions;
window.buildParkingQuestions = buildParkingQuestions;
window.buildDeadlineQuestions = buildDeadlineQuestions;
window.buildDescriptionQuestions = buildDescriptionQuestions;
window.buildAreaQuestions = buildAreaQuestions;
