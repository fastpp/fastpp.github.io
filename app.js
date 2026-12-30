/* ============================================================
   БЫСТРОЕ ПП — интерактив витрины
   ============================================================ */

'use strict';

/* ============================================================
   ПЛАТЁЖНЫЕ ССЫЛКИ ROBOKASSA — ЕДИНОЕ МЕСТО ДЛЯ ПЛАТНЫХ ПОЗИЦИЙ
   ------------------------------------------------------------
   Платные позиции: книга 03, книга 04 и комплект из двух книг.
   Книги 01, 02 и 05 — бесплатные: страницы read-01.html, read-02.html и read-05.html
   содержат описание и кнопку скачивания PDF, оплаты не требуют.

   Когда Robokassa выдаст готовые платёжные URL, замените null
   на строку со ссылкой нужной позиции — в одном месте, как здесь.
   Кнопка «Перейти к оплате» в окне оформления заказа сама
   откроет эту ссылку в новой вкладке.

   Пример готовой ссылки:
   'book-03': 'https://auth.robokassa.ru/Merchant/Index.aspx?MerchantLogin=LOGIN&InvId=101&OutSum=290.00&SignatureValue=HASH'
   ============================================================ */

const PAY_LINKS = {
  'book-03':    null, // Книга 03 «Ланчбокс в офис» — 290 ₽
  'book-04':    null, // Книга 04 «Быстрые перекусы» — 290 ₽
  'bundle-all': null  // Комплект: книги 03 + 04 — 490 ₽
};

/* ---------- Данные пяти книг для слайдера ---------- */

const BOOKS = [
  {
    id: '01',
    title: 'Книга 01. Ужин за 20 минут',
    pay: 'pay-book-01',
    price: '290 ₽',
    free: true,
    read: 'read-01.html',
    desc: 'Пятнадцать ужинов на одной сковороде: вес в граммах, КБЖУ на порцию, четыре шага и совет шефа. Внутри — список покупок, шпаргалка замен и готовое меню на неделю.',
    stats: [['20', 'страниц'], ['15', 'рецептов'], ['~404', 'ккал в среднем']],
    slides: [
      { label: 'Обложка', src: 'images/cover-01-dinner.jpg' },
      { label: 'Список покупок и замены', src: 'images/book-01-page-2-shopping.jpg' },
      { label: 'Карточка рецепта с КБЖУ', src: 'images/book-01-page-3-recipe.jpg' },
      { label: 'Карточка рецепта 2 с КБЖУ', src: 'images/book-01-page-3-2-recipe.jpg' },
      { label: 'Меню на неделю', src: 'images/book-01-page-4-menu.jpg' }
    ]
  },
  {
    id: '02',
    title: 'Книга 02. Завтрак за 10 минут',
    pay: 'pay-book-02',
    price: '290 ₽',
    free: true,
    read: 'read-02.html',
    desc: 'Пятнадцать завтраков за десять минут, часть — без плиты: микроволновка и заготовки с вечера. Внутри — список покупок, замены против лишнего сахара и меню на неделю.',
    stats: [['20', 'страниц'], ['15', 'рецептов'], ['~398', 'ккал в среднем']],
    slides: [
      { label: 'Обложка', src: 'images/cover-02-breakfast.jpg' },
      { label: 'Список покупок и замены', src: 'images/book-02-page-2-shopping.jpg' },
      { label: 'Карточка рецепта с КБЖУ', src: 'images/book-02-page-3-recipe.jpg' },
      { label: 'Карточка рецепта 2 с КБЖУ', src: 'images/book-02-page-3-2-recipe.jpg' },
      { label: 'Меню на неделю', src: 'images/book-02-page-4-menu.jpg' }
    ]
  },
  {
    id: '03',
    title: 'Книга 03. Ланчбокс в офис',
    pay: 'pay-book-03',
    price: '290 ₽',
    desc: 'Сытные обеды с собой: контейнер собирается максимум за пятнадцать минут, ничего не течёт и не превращается в кашу. Удобно брать на работу или учёбу.',
    stats: [['20', 'страниц'], ['15', 'рецептов'], ['~421', 'ккал в среднем']],
    slides: [
      { label: 'Обложка', src: 'images/cover-03-lunchbox.jpg' },
      { label: 'Список покупок и замены', src: 'images/book-03-page-2-shopping.jpg' },
      { label: 'Карточка рецепта с КБЖУ', src: 'images/book-03-page-3-recipe.jpg' },
      { label: 'Карточка рецепта 2 с КБЖУ', src: 'images/book-03-page-3-2-recipe.jpg' },
      { label: 'Меню на неделю', src: 'images/book-03-page-4-menu.jpg' }
    ]
  },
  {
    id: '04',
    title: 'Книга 04. Быстрые перекусы',
    pay: 'pay-book-04',
    price: '290 ₽',
    desc: 'Перекусы из простых продуктов: десять из пятнадцати — вообще без плиты и духовки. Форматы для сумки, рабочего стола и вечера перед сериалом.',
    stats: [['20', 'страниц'], ['15', 'рецептов'], ['~215', 'ккал в среднем']],
    slides: [
      { label: 'Обложка', src: 'images/cover-04-snacks.jpg' },
      { label: 'Список покупок и замены', src: 'images/book-04-page-2-shopping.jpg' },
      { label: 'Карточка рецепта с КБЖУ', src: 'images/book-04-page-3-recipe.jpg' },
      { label: 'Карточка рецепта 2 с КБЖУ', src: 'images/book-04-page-3-2-recipe.jpg' },
      { label: 'Меню на неделю', src: 'images/book-04-page-4-menu.jpg' }
    ]
  },
  {
    id: '05',
    title: 'Книга 05. Новогодний стол 2027',
    pay: 'pay-book-05',
    price: '290 ₽',
    free: true,
    read: 'read-05.html',
    desc: 'Пятнадцать блюд от канапе до глинтвейна: семь готовятся накануне. Внутри — таймлайн праздника по часам и список покупок на весь стол.',
    stats: [['20', 'страниц'], ['15', 'блюд'], ['~240', 'ккал в среднем']],
    slides: [
      { label: 'Обложка', src: 'images/cover-05-newyear.jpg' },
      { label: 'Список покупок и замены', src: 'images/book-05-page-2-shopping.jpg' },
      { label: 'Карточка рецепта с КБЖУ', src: 'images/book-05-page-3-recipe.jpg' },
      { label: 'Карточка рецепта 2 с КБЖУ', src: 'images/book-05-page-3-2-recipe.jpg' },
      { label: 'Меню на неделю', src: 'images/book-05-page-4-menu.jpg' }
    ]
  }
];

/* ---------- Состояние слайдера ---------- */

const state = { book: 0, slide: 0 };

const flipImg = document.getElementById('flipImg');
const flipChipLabel = document.getElementById('flipChipLabel');
const flipChipCount = document.getElementById('flipChipCount');
const flipTitle = document.getElementById('flipTitle');
const flipDesc = document.getElementById('flipDesc');
const flipStats = document.getElementById('flipStats');
const flipBuy = document.getElementById('flipBuy');
const flipNote = document.getElementById('flipNote');
const bookTabs = Array.from(document.querySelectorAll('.flip-tab'));
const flipSlideTabs = document.getElementById('flipSlideTabs');

function pad2(n) { return String(n).padStart(2, '0'); }

function renderFlip() {
  const book = BOOKS[state.book];
  const slide = book.slides[state.slide];

  flipImg.classList.add('is-loading');
  flipImg.onload = () => flipImg.classList.remove('is-loading');
  flipImg.src = slide.src;
  flipImg.alt = `${book.title} — ${slide.label}`;

  flipChipLabel.textContent = slide.label;
  flipChipCount.textContent = `${pad2(state.slide + 1)} / ${pad2(book.slides.length)}`;

  flipTitle.textContent = book.title;
  flipDesc.textContent = book.desc;

  flipStats.innerHTML = book.stats
    .map(([num, label]) => `<div class="stat"><b>${num}</b><span>${label}</span></div>`)
    .join('');

  /* Бесплатные книги ведут на страницу скачивания, платные — открывают окно оплаты */
  if (book.free) {
    flipBuy.href = book.read;
    flipBuy.removeAttribute('data-pay-name');
    flipBuy.removeAttribute('data-pay-price');
    flipBuy.textContent = 'Скачать книгу бесплатно';
    flipNote.textContent = 'Книга бесплатная: на её странице описание и кнопка «Скачать PDF»';
  } else {
    flipBuy.href = `#${book.pay}`;
    flipBuy.dataset.payName = book.title;
    flipBuy.dataset.payPrice = book.price;
    flipBuy.textContent = `Купить эту книгу за ${book.price}`;
    flipNote.textContent = 'PDF А4 · файл откроется сразу после оплаты и придёт на почту';
  }

  bookTabs.forEach((tab, i) => {
    tab.classList.toggle('is-active', i === state.book);
    tab.setAttribute('aria-selected', String(i === state.book));
  });

  /* Чипы страниц перестраиваются под число слайдов выбранной книги */
  flipSlideTabs.innerHTML = book.slides
    .map((s, i) => `<button class="slide-chip${i === state.slide ? ' is-active' : ''}" role="tab" aria-selected="${i === state.slide}" data-slide="${i}">${s.label}</button>`)
    .join('');
}

bookTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.book = Number(tab.dataset.book);
    state.slide = 0;
    renderFlip();
  });
});

/* Один обработчик на контейнер чипов: чипы пересоздаются при каждом рендере */
flipSlideTabs.addEventListener('click', (event) => {
  const chip = event.target.closest('.slide-chip');
  if (!chip) return;
  state.slide = Number(chip.dataset.slide);
  renderFlip();
});

document.getElementById('flipPrev').addEventListener('click', () => {
  const total = BOOKS[state.book].slides.length;
  state.slide = (state.slide - 1 + total) % total;
  renderFlip();
});

document.getElementById('flipNext').addEventListener('click', () => {
  const total = BOOKS[state.book].slides.length;
  state.slide = (state.slide + 1) % total;
  renderFlip();
});

/* ---------- Лайтбокс ---------- */

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');

function openLightbox() {
  const book = BOOKS[state.book];
  const slide = book.slides[state.slide];
  lbImg.src = slide.src;
  lbImg.alt = `${book.title} — ${slide.label} (полный размер)`;
  lbCaption.textContent = `${book.title} · ${slide.label}`;
  lightbox.showModal();
  document.body.classList.add('no-scroll');
}

function closeDialog(dialog) {
  if (typeof dialog.close === 'function' && dialog.open) dialog.close();
  if (!document.querySelector('dialog[open]')) document.body.classList.remove('no-scroll');
}

document.getElementById('pageFrame').addEventListener('click', openLightbox);

document.getElementById('lbPrev').addEventListener('click', () => {
  state.slide = (state.slide - 1 + BOOKS[state.book].slides.length) % BOOKS[state.book].slides.length;
  renderFlip();
  const book = BOOKS[state.book];
  const slide = book.slides[state.slide];
  lbImg.src = slide.src;
  lbCaption.textContent = `${book.title} · ${slide.label}`;
});

document.getElementById('lbNext').addEventListener('click', () => {
  state.slide = (state.slide + 1) % BOOKS[state.book].slides.length;
  renderFlip();
  const book = BOOKS[state.book];
  const slide = book.slides[state.slide];
  lbImg.src = slide.src;
  lbCaption.textContent = `${book.title} · ${slide.label}`;
});

/* ---------- Модальные окна документов и оплаты ---------- */

const payDialog = document.getElementById('dialog-pay');
const payName = document.getElementById('payName');
const payPrice = document.getElementById('payPrice');

document.querySelectorAll('[data-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dialog = document.getElementById(btn.dataset.dialog);
    if (dialog) {
      dialog.showModal();
      document.body.classList.add('no-scroll');
    }
  });
});

/* Крестики закрытия: и в диалогах документов/оплаты (.dlg-close),
   и в лайтбоксе страниц (.lb-close) — все помечены атрибутом data-close.
   Делегирование на document: обработчик не потеряется ни при каких
   перерисовках DOM и сработает даже на старых кэшированных страницах. */
document.addEventListener('click', (event) => {
  const closer = event.target.closest('[data-close]');
  if (closer && closer.isConnected) closeDialog(closer.closest('dialog'));
});

/* Кнопки покупки: открывают модальное окно оформления заказа */

let payCurrentKey = 'book-01';
const payConsent = document.getElementById('payConsent');
const payGoBtn = document.getElementById('payGoBtn');
const payFallback = document.getElementById('payFallback');

/* #flipBuy включён явно: его href меняется при каждом рендере,
   а защита по startsWith('#pay-') решает, платить или перейти к странице книги */
document.querySelectorAll('a[href^="#pay-"], #flipBuy').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    /* Если href сменился (книга стала бесплатной и ведёт на read-XX.html),
       обработчик оплаты не должен перехватывать переход */
    if (!link.getAttribute('href').startsWith('#pay-')) return;
    event.preventDefault();
    payCurrentKey = link.getAttribute('href').slice(1).replace(/^pay-/, '');
    payName.textContent = link.dataset.payName || 'Сборник «БЫСТРОЕ ПП»';
    payPrice.textContent = link.dataset.payPrice || '290 ₽';
    payConsent.checked = false;
    payGoBtn.disabled = true;
    payFallback.hidden = true;
    payDialog.showModal();
    document.body.classList.add('no-scroll');
  });
});

/* Кнопка оплаты активна только после согласия с офертой */
payConsent.addEventListener('change', () => {
  payGoBtn.disabled = !payConsent.checked;
});

/* Переход к оплате: открывает ссылку из PAY_LINKS в новой вкладке */
payGoBtn.addEventListener('click', () => {
  const url = PAY_LINKS[payCurrentKey];
  if (url) {
    window.open(url, '_blank', 'noopener');
  } else {
    payFallback.hidden = false;
  }
});

/* Закрытие по клику на подложку и по Esc */
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('no-scroll');
  });
});

/* ---------- Фильтр каталога ---------- */

const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
const bookCards = Array.from(document.querySelectorAll('.book-card'));

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    filterChips.forEach((c) => c.classList.toggle('is-active', c === chip));
    bookCards.forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.series !== filter);
    });
  });
});

/* ---------- Инициализация ---------- */

renderFlip();

if (window.lucide && typeof window.lucide.createIcons === 'function') {
  window.lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
}
