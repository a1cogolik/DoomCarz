'use strict';

/* ==============================
   НАБОРЫ ХАРАКТЕРИСТИК (чередуются между авто)
   ============================== */
const specSets = [
    // Набор 1: V12 атмо Lamborghini
    [
        { param: 'Двигатель', value: 'V12, 6.5 л, н/а' },
        { param: 'Мощность', value: '780 л.с. / 720 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '2.8 сек' },
        { param: 'Макс. скорость', value: '350 км/ч' },
        { param: 'Привод', value: 'Полный AWD' },
        { param: 'КПП', value: '7-ст. робот ISR' },
        { param: 'Расход (смеш.)', value: '19.6 л/100 км' },
        { param: 'Кузов', value: 'Купе' }
    ],
    // Набор 2: V10 Lamborghini/Porsche
    [
        { param: 'Двигатель', value: 'V10, 5.2 л, н/а' },
        { param: 'Мощность', value: '640 л.с. / 565 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '3.2 сек' },
        { param: 'Макс. скорость', value: '325 км/ч' },
        { param: 'Привод', value: 'Задний RWD' },
        { param: 'КПП', value: '7-ст. робот LDF' },
        { param: 'Расход (смеш.)', value: '14.9 л/100 км' },
        { param: 'Кузов', value: 'Купе' }
    ],
    // Набор 3: Porsche GT / BMW M
    [
        { param: 'Двигатель', value: 'Boxer-6, 4.0 л, н/а' },
        { param: 'Мощность', value: '510 л.с. / 470 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '3.4 сек' },
        { param: 'Макс. скорость', value: '318 км/ч' },
        { param: 'Привод', value: 'Задний RWD' },
        { param: 'КПП', value: '7-ст. робот PDK' },
        { param: 'Расход (смеш.)', value: '12.4 л/100 км' },
        { param: 'Кузов', value: 'Купе' }
    ],
    // Набор 4: BMW V8 турбо
    [
        { param: 'Двигатель', value: 'V8, 4.4 л, битурбо' },
        { param: 'Мощность', value: '625 л.с. / 750 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '3.2 сек' },
        { param: 'Макс. скорость', value: '305 км/ч' },
        { param: 'Привод', value: 'Полный xDrive' },
        { param: 'КПП', value: '8-ст. автомат' },
        { param: 'Расход (смеш.)', value: '11.5 л/100 км' },
        { param: 'Кузов', value: 'Фастбэк' }
    ],
    // Набор 5: Audi V10 / R8
    [
        { param: 'Двигатель', value: 'V10, 5.2 л, н/а' },
        { param: 'Мощность', value: '620 л.с. / 580 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '3.1 сек' },
        { param: 'Макс. скорость', value: '331 км/ч' },
        { param: 'Привод', value: 'Полный quattro' },
        { param: 'КПП', value: '7-ст. робот S tronic' },
        { param: 'Расход (смеш.)', value: '13.7 л/100 км' },
        { param: 'Кузов', value: 'Тарга' }
    ],
    // Набор 6: Toyota GR (уникальный)
    [
        { param: 'Двигатель', value: 'Inline-4, 2.0 л, турбо' },
        { param: 'Мощность', value: '272 л.с. / 370 Нм' },
        { param: 'Разгон 0–100 км/ч', value: '5.5 сек' },
        { param: 'Макс. скорость', value: '230 км/ч' },
        { param: 'Привод', value: 'Задний RWD' },
        { param: 'КПП', value: '6-ст. механика' },
        { param: 'Расход (смеш.)', value: '8.2 л/100 км' },
        { param: 'Кузов', value: 'Купе (GT-класс)' }
    ]
];

/* ==============================
   ДАННЫЕ КАТАЛОГА
   По скриншоту: Lamborghini (Aventador, Huracan, Urus),
   Porsche (GT3, Taycan, Spider), BMW (X6, M8, M4),
   Toyota (Supra, GR GT, Mark II), Audi (RS6, R8, A7)
   ============================== */
const carsData = [
    // --- LAMBORGHINI ---
    {
        id: 1,
        brand: 'Lamborghini',
        model: 'Aventador LP 780-4',
        modelShort: 'AVENTADOR',
        year: 2024,
        price: '38 000 000 ₽',
        maxSpeed: '350 км/ч',
        accel: '2.8 сек',
        hp: '780 л.с.',
        image: 'assets/image/catalog/Aventador.png',
        specs: specSets[0]
    },
    {
        id: 2,
        brand: 'Lamborghini',
        model: 'Diablo SV',
        modelShort: 'DIABLO',
        year: 1999,
        price: '18 500 000 ₽',
        maxSpeed: '330 км/ч',
        accel: '4.0 сек',
        hp: '530 л.с.',
        image: 'assets/image/catalog/Diablo.png',
        specs: [
            { param: 'Двигатель', value: 'V12, 5.7 л, н/а' },
            { param: 'Мощность', value: '530 л.с. / 580 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '4.0 сек' },
            { param: 'Макс. скорость', value: '330 км/ч' },
            { param: 'Привод', value: 'Задний RWD' },
            { param: 'КПП', value: '5-ст. механика' },
            { param: 'Расход (смеш.)', value: '22.4 л/100 км' },
            { param: 'Кузов', value: 'Купе' }
        ]
    },
    {
        id: 3,
        brand: 'Lamborghini',
        model: 'Urus Performante',
        modelShort: 'URUS',
        year: 2025,
        price: '32 500 000 ₽',
        maxSpeed: '306 км/ч',
        accel: '3.3 сек',
        hp: '666 л.с.',
        image: 'assets/image/catalog/Urus.png',
        specs: specSets[3]
    },
    // --- PORSCHE ---
    {
        id: 4,
        brand: 'Porsche',
        model: '911 GT3',
        modelShort: 'GT3',
        year: 2025,
        price: '21 500 000 ₽',
        maxSpeed: '318 км/ч',
        accel: '3.4 сек',
        hp: '510 л.с.',
        image: 'assets/image/catalog/GT3.png',
        specs: specSets[2]
    },
    {
        id: 5,
        brand: 'Porsche',
        model: 'Taycan Turbo S',
        modelShort: 'TAYCAN',
        year: 2025,
        price: '19 800 000 ₽',
        maxSpeed: '260 км/ч',
        accel: '2.8 сек',
        hp: '761 л.с.',
        image: 'assets/image/catalog/Taycan.png',
        specs: [
            { param: 'Двигатель', value: 'Электро, 2 мотора' },
            { param: 'Мощность', value: '761 л.с. / 1050 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '2.8 сек' },
            { param: 'Макс. скорость', value: '260 км/ч' },
            { param: 'Привод', value: 'Полный AWD' },
            { param: 'КПП', value: '2-ст. редуктор' },
            { param: 'Запас хода', value: '630 км (WLTP)' },
            { param: 'Кузов', value: 'Фастбэк' }
        ]
    },
    {
        id: 6,
        brand: 'Porsche',
        model: '718 Boxster Spyder',
        modelShort: 'SPYDER',
        year: 2024,
        price: '16 200 000 ₽',
        maxSpeed: '301 км/ч',
        accel: '4.0 сек',
        hp: '420 л.с.',
        image: 'assets/image/catalog/Spyder.png',
        specs: [
            { param: 'Двигатель', value: 'Boxer-6, 4.0 л, н/а' },
            { param: 'Мощность', value: '420 л.с. / 420 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '4.0 сек' },
            { param: 'Макс. скорость', value: '301 км/ч' },
            { param: 'Привод', value: 'Задний RWD' },
            { param: 'КПП', value: '6-ст. механика' },
            { param: 'Расход (смеш.)', value: '10.7 л/100 км' },
            { param: 'Кузов', value: 'Родстер' }
        ]
    },
    // --- BMW ---
    {
        id: 7,
        brand: 'BMW',
        model: 'X6 M Competition',
        modelShort: 'X6M',
        year: 2025,
        price: '14 300 000 ₽',
        maxSpeed: '290 км/ч',
        accel: '3.8 сек',
        hp: '625 л.с.',
        image: 'assets/image/catalog/X6M.png',
        specs: specSets[3]
    },
    {
        id: 8,
        brand: 'BMW',
        model: 'M8 Gran Coupé Competition',
        modelShort: 'M8',
        year: 2024,
        price: '15 600 000 ₽',
        maxSpeed: '305 км/ч',
        accel: '3.2 сек',
        hp: '625 л.с.',
        image: 'assets/image/catalog/M8.png',
        specs: specSets[3]
    },
    {
        id: 9,
        brand: 'BMW',
        model: 'M4 CSL',
        modelShort: 'M4',
        year: 2025,
        price: '12 100 000 ₽',
        maxSpeed: '307 км/ч',
        accel: '3.7 сек',
        hp: '550 л.с.',
        image: 'assets/image/catalog/M4.png',
        specs: [
            { param: 'Двигатель', value: 'Inline-6, 3.0 л, битурбо' },
            { param: 'Мощность', value: '550 л.с. / 650 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '3.7 сек' },
            { param: 'Макс. скорость', value: '307 км/ч' },
            { param: 'Привод', value: 'Задний RWD' },
            { param: 'КПП', value: '8-ст. автомат' },
            { param: 'Расход (смеш.)', value: '10.6 л/100 км' },
            { param: 'Кузов', value: 'Купе' }
        ]
    },
    // --- TOYOTA ---
    {
        id: 10,
        brand: 'Toyota',
        model: 'GR Supra 3.0',
        modelShort: 'SUPRA',
        year: 2025,
        price: '8 400 000 ₽',
        maxSpeed: '250 км/ч',
        accel: '4.3 сек',
        hp: '387 л.с.',
        image: 'assets/image/catalog/Supra.png',
        specs: [
            { param: 'Двигатель', value: 'Inline-6, 3.0 л, турбо' },
            { param: 'Мощность', value: '387 л.с. / 500 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '4.3 сек' },
            { param: 'Макс. скорость', value: '250 км/ч' },
            { param: 'Привод', value: 'Задний RWD' },
            { param: 'КПП', value: '8-ст. автомат' },
            { param: 'Расход (смеш.)', value: '9.3 л/100 км' },
            { param: 'Кузов', value: 'Купе' }
        ]
    },
    {
        id: 11,
        brand: 'Toyota',
        model: 'GR GT — Уникальный экземпляр',
        modelShort: 'GR GT',
        year: 2025,
        price: 'Под заказ',
        maxSpeed: '230 км/ч',
        accel: '5.5 сек',
        hp: '272 л.с.',
        image: 'assets/image/catalog/GR GT.png',
        specs: specSets[5]
    },
    {
        id: 12,
        brand: 'Toyota',
        model: 'GT86',
        modelShort: 'GT86',
        year: 2021,
        price: '3 800 000 ₽',
        maxSpeed: '230 км/ч',
        accel: '6.7 сек',
        hp: '200 л.с.',
        image: 'assets/image/catalog/GT86.png',
        specs: [
            { param: 'Двигатель', value: 'Boxer-4, 2.0 л, н/а' },
            { param: 'Мощность', value: '200 л.с. / 205 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '6.7 сек' },
            { param: 'Макс. скорость', value: '230 км/ч' },
            { param: 'Привод', value: 'Задний RWD' },
            { param: 'КПП', value: '6-ст. механика' },
            { param: 'Расход (смеш.)', value: '7.8 л/100 км' },
            { param: 'Кузов', value: 'Купе' }
        ]
    },
    // --- AUDI ---
    {
        id: 13,
        brand: 'Audi',
        model: 'RS6 Avant',
        modelShort: 'RS6',
        year: 2025,
        price: '11 800 000 ₽',
        maxSpeed: '305 км/ч',
        accel: '3.4 сек',
        hp: '600 л.с.',
        image: 'assets/image/catalog/RS6.png',
        specs: [
            { param: 'Двигатель', value: 'V8, 4.0 л, битурбо' },
            { param: 'Мощность', value: '600 л.с. / 800 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '3.4 сек' },
            { param: 'Макс. скорость', value: '305 км/ч' },
            { param: 'Привод', value: 'Полный quattro' },
            { param: 'КПП', value: '8-ст. автомат' },
            { param: 'Расход (смеш.)', value: '11.7 л/100 км' },
            { param: 'Кузов', value: 'Универсал' }
        ]
    },
    {
        id: 14,
        brand: 'Audi',
        model: 'R8 V10 Performance',
        modelShort: 'R8',
        year: 2024,
        price: '19 400 000 ₽',
        maxSpeed: '331 км/ч',
        accel: '3.1 сек',
        hp: '620 л.с.',
        image: 'assets/image/catalog/R8.png',
        specs: specSets[4]
    },
    {
        id: 15,
        brand: 'Audi',
        model: 'A5 Sportback 40 TFSI',
        modelShort: 'A5',
        year: 2025,
        price: '5 900 000 ₽',
        maxSpeed: '248 км/ч',
        accel: '6.3 сек',
        hp: '204 л.с.',
        image: 'assets/image/catalog/A5.png',
        specs: [
            { param: 'Двигатель', value: 'Inline-4, 2.0 л, турбо TFSI' },
            { param: 'Мощность', value: '204 л.с. / 340 Нм' },
            { param: 'Разгон 0–100 км/ч', value: '6.3 сек' },
            { param: 'Макс. скорость', value: '248 км/ч' },
            { param: 'Привод', value: 'Передний FWD' },
            { param: 'КПП', value: '7-ст. S tronic' },
            { param: 'Расход (смеш.)', value: '6.4 л/100 км' },
            { param: 'Кузов', value: 'Лифтбэк' }
        ]
    }
];

/* ==============================
   РЕНДЕРИНГ КАРТОЧЕК КАТАЛОГА
   ============================== */
const catalogGrid = document.getElementById('catalogGrid');
const modalBody = document.getElementById('modalBody');

if (catalogGrid) {
    carsData.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card';

        card.innerHTML = `
            <div class="car-card__visual">
                <div class="car-card__brand-label">${car.modelShort}</div>
                ${car.image ? `<img src="${car.image}" alt="${car.brand} ${car.model}" class="car-card__img">` : ''}
            </div>
            <div class="car-card__specs">
                <div class="car-card__spec">
                    <span class="car-card__spec-label">max speed</span>
                    <span class="car-card__spec-val">${car.maxSpeed}</span>
                </div>
                <div class="car-card__spec">
                    <span class="car-card__spec-label">0–100 км/ч</span>
                    <span class="car-card__spec-val">${car.accel}</span>
                </div>
                <div class="car-card__spec">
                    <span class="car-card__spec-label">HP</span>
                    <span class="car-card__spec-val">${car.hp.replace(' л.с.', '')}</span>
                </div>
            </div>
            <div class="car-card__footer">
                <div class="car-card__info">
                    <div class="car-card__brand">${car.brand}</div>
                    <div class="car-card__name">${car.model}</div>
                    <div class="car-card__year">${car.year}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;flex-shrink:0;">
                    <div class="car-card__price">${car.price}</div>
                    <button class="car-card__plus" aria-label="Подробнее">+</button>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openCarModal(car));
        catalogGrid.appendChild(card);
    });
}

/* ==============================
   МОДАЛЬНОЕ ОКНО КАТАЛОГА
   ============================== */
function openCarModal(car) {
    if (!modalBody) return;

    const rowsHTML = car.specs.map(spec => `
        <tr>
            <th>${spec.param}</th>
            <td>${spec.value}</td>
        </tr>
    `).join('');

    const mediaHTML = car.image
        ? `<div class="modal-car__visual">
               <div class="modal-car__label">${car.modelShort}</div>
               <img src="${car.image}" alt="${car.brand} ${car.model}" class="modal-car__img">
           </div>`
        : `<div class="modal-car__placeholder">${car.modelShort}</div>`;

    modalBody.innerHTML = `
        ${mediaHTML}
        <h2 class="modal-car__title">${car.brand} ${car.model}</h2>
        <table class="specs-table">
            <thead>
                <tr>
                    <th>Параметр</th>
                    <th>Значение</th>
                </tr>
            </thead>
            <tbody>
                ${rowsHTML}
                <tr><th>Год выпуска</th><td>${car.year}</td></tr>
                <tr><th>Цена</th><td style="color:var(--accent);font-weight:700;">${car.price}</td></tr>
            </tbody>
        </table>
        <div style="margin-top:1.5rem;">
            <a href="test-drive.html" class="btn btn--primary" style="width:100%;justify-content:center;">
                Записаться на тест-драйв
            </a>
        </div>
    `;

    openModal('modalOverlay');
}

