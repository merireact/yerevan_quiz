/* =========================================================================
   Новостройки Еревана — база данных ЖК и генератор вопросов.
   Картинки показываются ТОЛЬКО в вопросах "Угадай по фото".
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
   КАРТОЧКИ ЖК
   ========================================================================= */
const COMPLEXES = {
  // --- СТАРЫЕ ЖК (с ценами, рассрочкой и т.д.) ---
  gyurjyan: {
    name: "Gyurjyan Cascade",
    image: "assets/images/gyurjyan.png",
    district: "Нор-Норк",
    address: "ул. Гюрджян, 14/1",
    price: "от 800 000 драм/м² (25,26,27 — 830 000 драм/м²; 28,30 — от 800 000 драм/м²)",
    installment: "25,26,27: ПВ от 10%, 80% / 10%, срок до 60 мес. 28,30: 10% / 80% / 10%, 50 мес.",
    floors: "9–16 этажей",
    developer: "ART COMPANY",
    deadline: "2028–2030 (ориентир)"
  },
  firdus: {
    name: "Firdus Prime Residence",
    image: "assets/images/firdus.png",
    district: "Кентрон",
    address: "ул. Фирдуси (также ул. Ханджяна 7/2)",
    price: "от 2 150 000 ₽/м²",
    installment: "ПВ от 10%, рассрочка до 42 месяцев",
    floors: "12–17 этажей",
    developer: "ART COMPANY",
    deadline: "12/2029 (корп. 12), 14а — 10/2027, 14б — 12/2028, 10–11 — 04/2028"
  },
  neo: {
    name: "NEO Residential Complex",
    image: "assets/images/neo.png",
    district: "Малатия-Себастия",
    address: "ул. Кирка Киркоряна, 23/22",
    price: "980 000 драм/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "18 этажей",
    developer: "ARCADA",
    deadline: "IV квартал 2031 года (ориентир)"
  },
  shunch: {
    name: "SHUNCH Residential Complex",
    image: "assets/images/shunch.png",
    district: "Арабкир",
    address: "ул. Комитаса, 38/9",
    price: "от 1 050 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "21 этаж",
    developer: "ARCADA",
    deadline: "2031"
  },
  pullman: {
    name: "Pullman Residences Yerevan",
    image: "assets/images/pullman.png",
    district: "Норк-Мараш",
    address: "ул. Норки Айгинер, 180",
    price: "$4 740 – 5 790 / м²",
    installment: "30% первоначально, погасить за 20 мес",
    floors: "15 надземных + 4 подземных",
    developer: "PULLMAN",
    deadline: "2027 год"
  },
  amanoo: {
    name: "AMANOO",
    image: "assets/images/amanoo.png",
    district: "Норк-Мараш",
    address: "ул. Гарегина Овсепяна, 38/11",
    price: "SARIN: 1 900 000 драм/м²; IVY: 2 100 000 драм/м²",
    installment: "ПВ 30%, 12 мес; сданный — без рассрочки",
    floors: "SARIN: 4–7; IVY: 4–6",
    developer: "AMANOO",
    deadline: "SARIN: конец 2028 года"
  },
  skyline: {
    name: "Skyline",
    image: "assets/images/skyline.png",
    district: "Арабкир",
    address: "ул. Братьев Орбели, 23-29",
    price: "от 1 500 000 ₽/м²",
    installment: "ПВ 20%, 80% до конца сдачи, 24 мес",
    floors: "5 корпусов; до 35 этажей",
    developer: "RENSHIN",
    deadline: "2028 год"
  },
  artlife: {
    name: "ARTLIFE KEMPINSKI RESIDENCES",
    image: "assets/images/artlife.png",
    district: "Кентрон",
    address: "ул. Теряна, 107",
    price: "около $7 500 – 7 900 / м²",
    installment: "без рассрочки",
    floors: "4 корпуса; 18 этажей",
    developer: "RENSHIN",
    deadline: "2026–2027"
  },
  opus: {
    name: "OPUS RESIDENCES",
    image: "assets/images/opus.png",
    district: "Ереван (ул. Дро)",
    address: "ул. Дро, 11/2",
    price: "от 740 000 – 895 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%",
    floors: "3 корпуса; 16 этажей",
    developer: "ARM CONSTRUCT",
    deadline: "2031 (ориентир)"
  },
  address: {
    name: "THE ADDRESS YEREVAN",
    image: "assets/images/address.png",
    district: "Кентрон",
    address: "Цицернакабердское шоссе, 33/3",
    price: "от 980 000 – 1 400 000 ₽/м²",
    installment: "36 мес — без процентов; 48 мес — 10%; 60 мес — 15%; бронь 1 000 000",
    floors: "3 корпуса; 21 этаж",
    developer: "ARM CONSTRUCT",
    deadline: "2032 год"
  },
  bedeck_davtashen: {
    name: "BEDECK. Давташен",
    image: "assets/images/bedeck_davtashen.png",
    district: "Давташен",
    address: "ул. Пирумяннер, 13",
    price: "от 650 000 ₽/м²",
    installment: "ПВ 25%, каждые 6 мес по 25%",
    floors: "5 корпусов; 18 этажей",
    developer: "BEDECK",
    deadline: "2027–2028 (ориентир)"
  },
  bedeck_davidbek: {
    name: "Bedeck David Bek",
    image: "assets/images/bedeck_davidbek.png",
    district: "Нор Норк",
    address: "ул. Давида Бека, 105",
    price: "от 410 000 – 510 000 / м²",
    installment: "25% и каждые 6 мес по 25%",
    floors: "10 корпусов; 14–15 этажей",
    developer: "BEDECK",
    deadline: "начало 2028"
  },
  parkline: {
    name: "Parkline Residence",
    image: "assets/images/parkline.png",
    district: "Арабкир",
    address: "ул. Г. Гапанцяна, 1/10",
    price: "от 410 000 ₽/м²",
    installment: "30% / 40% / 30% — через 6 мес",
    floors: "1 корпус; 16 этажей",
    developer: "BEDECK",
    deadline: "2027–2028 (ориентир)"
  },
  bedeck_abovyan: {
    name: "Bedeck Abovyan",
    image: "assets/images/bedeck_abovyan.png",
    district: "Абовян",
    address: "г. Абовян, ул. Севани, 4/10",
    price: "500 000 / м²",
    installment: "2 года: ПВ 20%, 20% каждые 6 мес (4 раза)",
    floors: "16 этажей",
    developer: "BEDECK",
    deadline: "2028 год"
  },
  garun: {
    name: "GARUN HILLS",
    image: "assets/images/garun.png",
    district: "Канакер-Зейтун",
    address: "ул. Давида Анхагта, 14/10",
    price: "около 600 000 ₽/м²",
    installment: "30% погасить до марта 2027",
    floors: "около 12 этажей",
    developer: "ART RESIDENCE",
    deadline: "2027 (ориентир)"
  },
  clubhouse: {
    name: "CLUBHOUSE",
    image: "assets/images/clubhouse.png",
    district: "Норк-Мараш",
    address: "точный адрес уточнить",
    price: "от 34 м² — 39 000 000",
    installment: "ПВ 10%, погасить за 2 года",
    floors: "уточнить",
    developer: "ART RESIDENCE",
    deadline: "уже сдано"
  },
  komitas_park: {
    name: "KOMITAS PARK",
    image: "assets/images/komitas_park.png",
    district: "Арабкир",
    address: "район ул. Грибоедова, Мамиконянца и Тиграняна",
    price: "650 000 / м²",
    installment: "30% первоначалка",
    floors: "уточнить",
    developer: "ORD DEVELOPMENT",
    deadline: "уточнить"
  },
  hayview: {
    name: "HAY VIEW Residence",
    image: "assets/images/hayview.png",
    district: "Арабкир",
    address: "ул. Эмина, 23",
    price: "от 680 000 – 960 000 ₽/м²",
    installment: "ПВ от 30%",
    floors: "уточнить",
    developer: "HAY DEVELOP",
    deadline: "I квартал 2028 года (ориентир)"
  },
  new_komitas: {
    name: "NEW KOMITAS",
    image: "assets/images/new_komitas.png",
    district: "Арабкир",
    address: "ул. Овсепа Аргутяна, 15/10",
    price: "от 620 000 – 650 000 /м²",
    installment: "ПВ 20–30%, рассрочка 20–40 мес (по корпусу); A4 — 40 мес/20%, A3,A5 — 36 мес/20%, A2,A6,A7 — 28 мес/30%, A1,A8,A9,A10 — 20 мес/30%",
    floors: "17 этажей; 10 корпусов в комплексе А",
    developer: "METTA GROUP",
    deadline: "июнь 2027 — март 2028 (по корпусу)"
  },
  nairian_amrots: {
    name: "Nairian Amrots",
    image: "assets/images/nairian_amrots.png",
    district: "Егвард",
    address: "43-49 Yerevanyan St.",
    price: "380 000 ֏/м²",
    installment: "если рассрочка на 60 мес - 20 процентов, но кв м меньше 80; 36 - 48 мес без процентов",
    floors: "13 этажей, 1 - коммерческий",
    developer: "CityNest",
    deadline: "декабрь 2029"
  },
  arcada_ardi: {
    name: "ARCADA ARDI",
    image: "assets/images/arcada_ardi.png",
    district: "Канакер-Зейтун",
    address: "проспект Давида Анахта, 11/3 и 11/8",
    price: "примерно 700.000 - 1.000.000 ֏/м²",
    installment: "36 мес - без процентов; 48 мес - 10 процентов; 60 мес - 15 процентов",
    floors: "4 корпуса; 1 и 4 корпус - 15, 2 и 3 - 17 этажей",
    developer: "Arcada",
    deadline: "2030 год"
  },
  arare_abovyan: {
    name: "ARARE ABOVYAN",
    image: "assets/images/arare_abovyan.png",
    district: "Абовян, Котайк",
    address: "Абовян, Котайкская область, район Адрут, 1-я улица, 1-й переулок, 2/1",
    price: "примерно 380.000 ֏/м²",
    installment: "30% 70 % погасить до 12/2028",
    floors: "4 корпуса; 16 этажей",
    developer: "Arare LLC",
    deadline: "2028 год"
  },
  cascade_view: {
    name: "CASCADE VIEW",
    image: "assets/images/cascade_view.png",
    district: "Кентрон",
    address: "Гоар Гаспарян 9, 11",
    price: "от 950 000 - 1 500 000 ֏/м²",
    installment: "первоначальный взнос 20 %, рассрочка до октября 2027 года",
    floors: "два здания по 6 этажей",
    developer: "WE Construction",
    deadline: "ноябрь 2027"
  },

  // НОВЫЙ ЖК BEDECK МАСИС
  bedeck_masis_new: {
    name: "Bedeck Масис",
    image: "assets/images/masis.png",
    district: "Масис",
    address: "г. Масис, ул. Черагцу 28/1",
    price: "от 380 000 - 440 000 ֏/м²",
    installment: "20 % перв взнос, за 2 года",
    floors: "уточнить",
    developer: "BEDECK",
    deadline: "Ориентир: 2028 годы"
  },

  // --- НОВЫЕ ЖК ИЗ ТАБЛИЦ (только квартал и застройщик) ---
  heaven: { name: "Heaven", district: "Кентрон", developer: "HEVN" },
  parajanov_club_house: { name: "Parajanov club house", district: "Кентрон", developer: "RUTSOG INVEST" },
  sunday_towers: { name: "Sunday Towers", district: "Арабкир", developer: "SUNDAY TOWERS" },
  antar: { name: "Antar", district: "Арабкир", developer: "ART COMPANY" },
  liberty_1: { name: "Liberty 1", district: "Арабкир", developer: "LIBERTY" },
  tichina_five: { name: "Tichina Five Residence", district: "Малатия-Себастия", developer: "FOUNDER" },
  fuchik: { name: "Fuchik", district: "Ачапняк", developer: "FOUNDER" },
  millennium_park: { name: "Millennium Park", district: "Малатия-Себастия", developer: "FOUNDER" },
  komitas_60: { name: "Komitas 60", district: "Арабкир", developer: "ARM CONSTRUCT" },
  atlantis_prime: { name: "Atlantis Prime", district: "Арабкир", developer: "ARM CONSTRUCT" },
  ani_premium: { name: "Ani Premium", district: "Арабкир", developer: "ART COMPANY" },
  nova: { name: "Nova", district: "Канакер-Зейтун", developer: "NOVA BUILDING" },
  azatutyun: { name: "Azatutyun", district: "Канакер-Зейтун", developer: "GREEN PROPERTY" },
  park_building: { name: "Park Building", district: "Давташен", developer: "ART RESIDENCE" },
  green_hills: { name: "Green Hills", district: "Нор Норк", developer: "GREEN HILLS" },
  novem_residence: { name: "Novem Residence", district: "Аван", developer: "NEW CITY" },
  avan_duryan: { name: "Avan Duryan", district: "Аван", developer: "DURYAN 2 U SHIN STROY" },
  acharyan: { name: "Acharyan", district: "Аван", developer: "NEW CITY" },
  acharyan_residence: { name: "Acharyan Residence", district: "Аван", developer: "NEW CITY" },
  ivy: { name: "Ivy", district: "Норк Мараш", developer: "AMANOO" },
  sarin: { name: "Sarin", district: "Норк Мараш", developer: "AMANOO" },
  monterosso: { name: "Monterosso", district: "Норк Мараш", developer: "AZBUKA DEVELOPMENT" },
  lotus: { name: "LOTUS", district: "Норк Мараш", developer: "NEW CITY" },
  zepyur: { name: "Zepyur", district: "Нор Гех", developer: "ARCADA" },
  zaart: { name: "Zaart", district: "Кентрон", developer: "ORD DEVELOPMENT" },
  arare_davtashen: { name: "Arare Davtashen", district: "Давташен", developer: "ARARE" },
  // bedeck_masis уже добавлен выше, так как у него есть полные данные.
  // Но если вы хотите, чтобы он был просто в общем списке:
  // bedeck_masis: { name: "Bedeck Masis", district: "Масис", developer: "BEDECK" },
  monte_residence: { name: "Monte Residence", district: "Лениградян", developer: "MONTE" },
  nest_residence: { name: "Nest Residence", district: "Давташен", developer: "CITYNEST" },
  ivy_garden: { name: "Ivy Garden", district: "Норк Мараш", developer: "IVY GARDEN" },
  femida: { name: "Femida", district: "Давташен", developer: "IVY GARDEN" },
  harmony_residence: { name: "Harmony Residence", district: "Аван", developer: "IVY GARDEN" },
  yerevan_gate: { name: "Yerevan Gate", district: "Кентрон", developer: "HOLM" },
  teryan_residence: { name: "Teryan Residence", district: "Касах", developer: "HOLM" },
  luyser: { name: "Luyser", district: "Аштарак", developer: "LUYSER" }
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

/* ---------- Угадай ЖК по фотографии ---------- */
function buildPhotoQuestions() {
  const questions = [];
  Object.values(COMPLEXES).forEach((c) => {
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

/* ---------- В каком квартале находится ---------- */
function buildDistrictOnlyQuestions() {
  const questions = [];
  const districts = [...new Set(Object.values(COMPLEXES).map((c) => c.district))]
    .filter((d) => d && d !== "уточнить");

  Object.values(COMPLEXES).forEach((c) => {
    if (!c.district || c.district === "уточнить") return;
    const wrongs = shuffle(districts.filter((d) => d !== c.district)).slice(0, 3);
    if (wrongs.length < 3) return;
    questions.push({
      text: `В каком квартале находится ЖК «${c.name}»?`,
      category: "Квартал",
      mode: "district",
      answers: makeAnswers(c.district, wrongs)
    });
  });
  return questions;
}

/* ---------- Район и адрес (только для тех, у кого есть address) ---------- */
function buildLocationQuestions() {
  const questions = [];
  Object.values(COMPLEXES).forEach((c) => {
    if (!c.district || !c.address || c.district === "уточнить" || c.address === "уточнить") return;

    const correctText = `${c.district}, ${c.address}`;
    const allLocations = Object.values(COMPLEXES)
      .filter((x) => x.district && x.address && x.name !== c.name && x.address !== "уточнить" && !x.address.startsWith("точный"))
      .map((x) => `${x.district}, ${x.address}`);

    const wrongs = shuffle([...new Set(allLocations)]).slice(0, 3);

    if (wrongs.length === 3) {
      questions.push({
        text: `Какой район и адрес у ЖК «${c.name}»?`,
        category: "Район и адрес",
        mode: "location",
        answers: makeAnswers(correctText, wrongs)
      });
    }
  });
  return questions;
}

/* ---------- Стоимость (только для тех, у кого есть price) ---------- */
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

/* ---------- Рассрочка (только для тех, у кого есть installment) ---------- */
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

/* ---------- Этажность (только для тех, у кого есть floors) ---------- */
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

/* ---------- Сроки сдачи (только для тех, у кого есть deadline) ---------- */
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

/* =========================================================================
   Сборка банка
   ========================================================================= */
function buildQuestionBank() {
  const bank = [
    ...buildPhotoQuestions(),
    ...buildDeveloperQuestions(),
    ...buildDistrictOnlyQuestions(),
    ...buildLocationQuestions(),
    ...buildPriceQuestions(),
    ...buildInstallmentQuestions(),
    ...buildFloorsQuestions(),
    ...buildDeadlineQuestions()
  ];
  const seen = new Set();
  return bank.filter((q) => {
    if (seen.has(q.text)) return false;
    seen.add(q.text);
    return true;
  });
}

function buildPhotoOnlyBank() {
  return buildPhotoQuestions();
}

/* Экспорт */
window.COMPLEXES = COMPLEXES;
window.shuffle = shuffle;
window.buildQuestionBank = buildQuestionBank;
window.buildPhotoOnlyBank = buildPhotoOnlyBank;
