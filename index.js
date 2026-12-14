// Кейсы для портфолио: категория нужна для фильтра, cover — градиент-обложка
const CASES = [
  {
    id: "villa-rosa",
    cat: "wedding",
    catName: "Свадьба",
    title: "Свадьба в Villa Rosa",
    meta: "280 гостей · Тоскана, Италия",
    cover: "linear-gradient(160deg, #5a2a3e, #1a0e18)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Legant_table_setting_with_white_floral_centerpiece.jpg/1920px-Legant_table_setting_with_white_floral_centerpiece.jpg",
    desc: "Двухдневное торжество на вилле XVI века: камерная церемония на закате, ужин под открытым небом и живой оркестр. Логистику 280 гостей и трансферы взяли на себя полностью.",
    specs: { "Гостей": "280", "Формат": "2 дня", "Бюджет": "от 12 млн ₽", "Локация": "Тоскана" }
  },
  {
    id: "nord-wave",
    cat: "corporate",
    catName: "Корпоратив",
    title: "Годовой вечер Nord Wave",
    meta: "600 гостей · Москва",
    cover: "linear-gradient(160deg, #23364f, #0d1219)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/2022_-_Corporate_Innovation_Summit_event_BE6_9098_%2852470413530%29.jpg/1920px-2022_-_Corporate_Innovation_Summit_event_BE6_9098_%2852470413530%29.jpg",
    desc: "Корпоратив IT-компании с премией года. Собрали сценарий под ценности бренда, заказали световое шоу и синхронизировали 600 гостей без единой задержки по таймингу.",
    specs: { "Гостей": "600", "Формат": "1 вечер", "Бюджет": "от 9 млн ₽", "Локация": "Москва" }
  },
  {
    id: "maison-launch",
    cat: "launch",
    catName: "Запуск",
    title: "Презентация Maison Éclat",
    meta: "180 гостей · Санкт-Петербург",
    cover: "linear-gradient(160deg, #4a3a22, #15100a)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Jessica_Minh_Anh_at_Runway_on_the_Runway_Fashion_and_Sustainability_Show_2020_%282%29.jpg/1920px-Jessica_Minh_Anh_at_Runway_on_the_Runway_Fashion_and_Sustainability_Show_2020_%282%29.jpg",
    desc: "Закрытый запуск новой линейки парфюма: иммерсивная инсталляция, пресс-вечер и продуманные точки контакта гостя с продуктом. Каждый кадр работал на соцсети бренда.",
    specs: { "Гостей": "180", "Формат": "пресс-вечер", "Бюджет": "от 5 млн ₽", "Локация": "Санкт-Петербург" }
  },
  {
    id: "aurora-birthday",
    cat: "wedding",
    catName: "Свадьба",
    title: "Свадьба Aurora",
    meta: "120 гостей · Подмосковье",
    cover: "linear-gradient(160deg, #6b4a5c, #1c1119)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Scarborough_House_outdoor_wedding_ceremony.jpg/1920px-Scarborough_House_outdoor_wedding_ceremony.jpg",
    desc: "Камерная свадьба с акцентом на флористику и гастрономию. Шеф составил авторское меню с учётом аллергий гостей, а декор построили вокруг сезонных цветов.",
    specs: { "Гостей": "120", "Формат": "1 день", "Бюджет": "от 6 млн ₽", "Локация": "Подмосковье" }
  },
  {
    id: "atlas-summit",
    cat: "corporate",
    catName: "Корпоратив",
    title: "Конференция Atlas Summit",
    meta: "400 гостей · Казань",
    cover: "linear-gradient(160deg, #2b4a45, #0d1716)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Audience_at_Access_to_Arts_Conference_Chandigarh.jpg/1920px-Audience_at_Access_to_Arts_Conference_Chandigarh.jpg",
    desc: "Деловая конференция с вечерней программой. Взяли на себя площадку, технику, кейтеринг и вечерний гала-ужин — гости переходили из зала в зал по единому таймингу.",
    specs: { "Гостей": "400", "Формат": "1 день", "Бюджет": "от 7 млн ₽", "Локация": "Казань" }
  },
  {
    id: "lumen-drop",
    cat: "launch",
    catName: "Запуск",
    title: "Pop-up Lumen",
    meta: "250 гостей · Москва",
    cover: "linear-gradient(160deg, #4a2b52, #130d18)",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Beach-Please-2022-crowd-stage-lights-night-performance.jpg/1920px-Beach-Please-2022-crowd-stage-lights-night-performance.jpg",
    desc: "Трёхдневный pop-up с очередью на вход. Собрали сценографию, диджитал-механику с записью и шоу-программу на открытии — о запуске написали профильные медиа.",
    specs: { "Гостей": "250", "Формат": "3 дня", "Бюджет": "от 4 млн ₽", "Локация": "Москва" }
  }
];

// Базовые ставки за гостя и коэффициенты по типу события
const EVENT_TYPES = {
  wedding: { label: "Свадьба", perGuest: 8500 },
  corporate: { label: "Корпоратив", perGuest: 6000 },
  birthday: { label: "День рождения", perGuest: 5000 },
  launch: { label: "Запуск бренда", perGuest: 12000 }
};

// Быстрый доступ к частым элементам
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// Показываем число с пробелами между разрядами: 1234567 -> "1 234 567"
function formatMoney(value) {
  return Math.round(value).toLocaleString("ru-RU") + " ₽";
}

// Убираем из телефона всё, кроме цифр, чтобы проверять длину
function digitsOnly(value) {
  return value.replace(/\D/g, "");
}

// Короткая проверка телефона: от 10 до 15 цифр — этого достаточно для РФ и зарубежных номеров
function isValidPhone(value) {
  const digits = digitsOnly(value);
  return digits.length >= 10 && digits.length <= 15;
}

// Всплывающее уведомление снизу экрана
let toastTimer = null;
function showToast(text) {
  const toast = $("#toast");
  const toastText = $("#toastText");
  if (!toast || !toastText) return;
  toastText.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

// Модальные окна

let lastFocused = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  // Если меню открыто, прячем его — иначе оно останется за модалкой
  if (nav) {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  }

  // Возвращаем форму в исходное состояние, если её уже отправляли раньше
  const form = $("form", modal);
  const success = $(".form-success", modal);
  if (form && success && !success.hidden) {
    form.reset();
    success.hidden = true;
    form.querySelectorAll(".form-group, .form-row, .checkbox, button[type=submit]").forEach((el) => {
      el.style.display = "";
    });
    form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  }

  lastFocused = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  const closeBtn = $(".modal__close", modal);
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.is-open")) {
    document.body.classList.remove("is-locked");
  }
  if (lastFocused) lastFocused.focus();
}

// Кнопки с data-open-modal открывают нужное окно по id
document.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-open-modal]");
  if (opener) {
    event.preventDefault();
    // Если уже открыто другое окно (например, кейс), сначала закрываем его
    document.querySelectorAll(".modal.is-open").forEach((m) => {
      if (m.id !== opener.dataset.openModal) closeModal(m);
    });
    openModal(opener.dataset.openModal);
  }
  const closer = event.target.closest("[data-close-modal]");
  if (closer) {
    closeModal(closer.closest(".modal"));
  }
});

// Закрытие по Esc и клику по фону уже покрыты обработчиками выше/ниже
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const open = document.querySelector(".modal.is-open");
    if (open) closeModal(open);
    if (nav) {
      nav.classList.remove("is-open");
      burger.classList.remove("is-active");
      burger.setAttribute("aria-expanded", "false");
    }
  }
});


const header = $("#header");
const burger = $("#burger");
const nav = $("#nav");

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  burger.classList.toggle("is-active", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
});

// На десктопе меню не должно оставаться в открытом состоянии
window.addEventListener("resize", () => {
  if (window.innerWidth >= 900) {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  }
});

// Клик по ссылке в мобильном меню закрывает его
$$(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  });
});

// Появление блоков при скролле

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveals() {
  $$(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}
observeReveals();

// Анимированные счётчики

function animateCount(el) {
  const target = Number(el.dataset.target);
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Плавное замедление в конце через ease-out
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

$$(".stat__num").forEach((el) => counterObserver.observe(el));


const casesGrid = $("#casesGrid");

function renderCases() {
  casesGrid.innerHTML = CASES.map((item) => `
    <article class="case-card reveal" data-cat="${item.cat}" data-id="${item.id}" style="--cover: ${item.cover}">
      <img class="case-card__img" src="${item.img}" alt="${item.title}" loading="lazy">
      <span class="case-card__arrow" aria-hidden="true">↗</span>
      <div class="case-card__inner">
        <span class="case-card__cat">${item.catName}</span>
        <h3 class="case-card__title">${item.title}</h3>
        <span class="case-card__meta">${item.meta}</span>
      </div>
    </article>
  `).join("");
  observeReveals();
  bindCaseCards();
}

// Клик по карточке открывает модалку с деталями кейса
function bindCaseCards() {
  $$(".case-card", casesGrid).forEach((card) => {
    card.addEventListener("click", () => openCase(card.dataset.id));
  });
}

function openCase(id) {
  const item = CASES.find((c) => c.id === id);
  if (!item) return;

  $("#caseTitle").textContent = item.title;
  $("#caseCategory").textContent = item.catName;
  $("#caseDesc").textContent = item.desc;
  $("#caseCover").style.setProperty("--cover", item.cover);
  $("#caseCover").style.background = item.cover;
  const photo = $("#casePhoto");
  if (photo) {
    photo.src = item.img;
    photo.alt = item.title;
  }

  $("#caseSpecs").innerHTML = Object.entries(item.specs)
    .map(([key, value]) => `<div class="spec"><span>${key}</span><strong>${value}</strong></div>`)
    .join("");

  openModal("modal-case");
}

renderCases();

// Фильтр: показываем только карточки нужной категории
$$(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".filter").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    const filter = button.dataset.filter;
    $$(".case-card", casesGrid).forEach((card) => {
      const match = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});


const builderState = {
  type: "wedding",
  format: 0.9,
  guests: 80,
  addons: []
};

const guestsRange = $("#guestsRange");
const guestsValue = $("#guestsValue");

function renderBuilder() {
  const base = EVENT_TYPES[builderState.type];
  const guestCost = base.perGuest * builderState.format;
  const guestsTotal = guestCost * builderState.guests;
  const addonsTotal = builderState.addons.reduce((sum, price) => sum + price, 0);
  const total = guestsTotal + addonsTotal;

  $("#builderTotal").textContent = formatMoney(total);
  $("#builderPer").textContent = "≈ " + formatMoney(total / builderState.guests) + " на гостя";

  // Собираем строки сметы: тип события, гости и каждая доп. услуга
  const rows = [
    { name: base.label + " (база)", value: formatMoney(guestsTotal) }
  ];
  if (addonsTotal > 0) {
    rows.push({ name: "Доп. услуги", value: formatMoney(addonsTotal) });
  }
  $("#builderBreakdown").innerHTML = rows
    .map((row) => `<li><span>${row.name}</span><span>${row.value}</span></li>`)
    .join("");

  guestsValue.textContent = builderState.guests + " гостей";
}

// Переключение типа события
$$("#typeSegmented .seg").forEach((button) => {
  button.addEventListener("click", () => {
    $$("#typeSegmented .seg").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    builderState.type = button.dataset.type;
    renderBuilder();
  });
});

// Переключение формата вечера — множитель к цене за гостя
$$("#formatSegmented .seg").forEach((button) => {
  button.addEventListener("click", () => {
    $$("#formatSegmented .seg").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    builderState.format = Number(button.dataset.format);
    renderBuilder();
  });
});

guestsRange.addEventListener("input", () => {
  builderState.guests = Number(guestsRange.value);
  renderBuilder();
});

// Доп. услуги: при каждом изменении пересобираем массив выбранных цен
$$("#addons input").forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    builderState.addons = $$("#addons input:checked").map((el) => Number(el.value));
    renderBuilder();
  });
});

renderBuilder();


$$(".faq__item").forEach((item) => {
  const question = $(".faq__question", item);
  const answer = $(".faq__answer", item);

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    // Закрываем все остальные, чтобы открытым был только один пункт
    $$(".faq__item").forEach((other) => {
      other.classList.remove("is-open");
      $(".faq__question", other).setAttribute("aria-expanded", "false");
      $(".faq__answer", other).style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("is-open");
      question.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});


// Подсвечиваем поле ошибкой и возвращаем true/false
function setFieldError(input, hasError) {
  const group = input.closest(".form-group");
  if (!group) return;
  group.classList.toggle("invalid", hasError);
}

// Проверяем одну форму и показываем успех, если всё верно
function handleForm(form, successEl, onSuccess) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    const nameInput = form.querySelector('input[type="text"]');
    if (nameInput) {
      const bad = nameInput.value.trim().length < 2;
      setFieldError(nameInput, bad);
      if (bad) valid = false;
    }

    const phoneInput = form.querySelector('input[type="tel"]');
    if (phoneInput) {
      const bad = !isValidPhone(phoneInput.value);
      setFieldError(phoneInput, bad);
      if (bad) valid = false;
    }

    // Согласие есть только в основной форме
    const consent = form.querySelector('input[type="checkbox"]');
    const consentError = form.querySelector(".form-error--consent");
    if (consent) {
      const bad = !consent.checked;
      if (consentError) consentError.classList.toggle("is-visible", bad);
      if (bad) valid = false;
    }

    if (!valid) return;

    if (onSuccess) onSuccess();
    if (successEl) {
      form.querySelectorAll(".form-group, .form-row, .checkbox, button[type=submit]").forEach((el) => {
        el.style.display = "none";
      });
      successEl.hidden = false;
    }
    showToast("Заявка отправлена — скоро свяжемся!");
  });

  // Убираем ошибку, как только пользователь начал исправлять поле
  form.querySelectorAll("input, textarea, select").forEach((input) => {
    input.addEventListener("input", () => {
      setFieldError(input, false);
      const consentError = form.querySelector(".form-error--consent");
      if (consentError) consentError.classList.remove("is-visible");
    });
  });
}

handleForm($("#leadForm"), $("#leadSuccess"));

handleForm($("#modalLeadForm"), $("#modalLeadSuccess"));

// Выбор пакета в CTA-блоке
$$(".tier").forEach((tier) => {
  tier.addEventListener("click", () => {
    $$(".tier").forEach((t) => t.classList.remove("active"));
    tier.classList.add("active");
    tier.querySelector("input").checked = true;
  });
});


// Параллакс мягкого свечения в hero: смещаем ореол вслед за курсором
const heroVisual = $("#heroVisual");
const auraHalo = $("#auraHalo");
if (heroVisual && auraHalo) {
  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    auraHalo.style.transform = `translate(${x * 26}px, ${y * 26}px)`;
  });
  heroVisual.addEventListener("mouseleave", () => {
    auraHalo.style.transform = "translate(0, 0)";
  });
}

// Текущий год в подвале
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
