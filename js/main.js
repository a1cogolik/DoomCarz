'use strict';

/* ==============================
   БУРГЕР-МЕНЮ
   ============================== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        nav.classList.toggle('open');
    });

    // Закрытие при клике на пункт меню
    nav.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('open');
            nav.classList.remove('open');
        });
    });

    // Закрытие при клике вне меню
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !burger.contains(e.target)) {
            burger.classList.remove('open');
            nav.classList.remove('open');
        }
    });
}

/* ==============================
   ДАТА И ВРЕМЯ (главная страница)
   ============================== */
const datetimeEl = document.getElementById('datetime');

if (datetimeEl) {
    const updateDatetime = () => {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        datetimeEl.textContent = `Сегодня: ${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`;
    };

    updateDatetime();
    setInterval(updateDatetime, 1000);
}

/* ==============================
   СЛАЙДЕР (главная страница)
   ============================== */
const sliderTrack = document.getElementById('sliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const sliderDotsContainer = document.getElementById('sliderDots');

if (sliderTrack) {
    const slides = sliderTrack.querySelectorAll('.slider__slide');
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoPlayTimer = null;

    // Создаём точки
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'slider__dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Слайд ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        sliderDotsContainer.appendChild(dot);
    });

    const getDots = () => sliderDotsContainer.querySelectorAll('.slider__dot');

    const goTo = (index) => {
        currentIndex = (index + totalSlides) % totalSlides;
        sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
        getDots().forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    };

    const next = () => goTo(currentIndex + 1);
    const prev = () => goTo(currentIndex - 1);

    sliderNext.addEventListener('click', () => { next(); resetAutoPlay(); });
    sliderPrev.addEventListener('click', () => { prev(); resetAutoPlay(); });

    const startAutoPlay = () => {
        autoPlayTimer = setInterval(next, 4000);
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    };

    startAutoPlay();
}

/* ==============================
   УТИЛИТЫ МОДАЛЬНЫХ ОКОН
   ============================== */

/**
 * Открыть оверлей модального окна
 * @param {string} overlayId - ID оверлея
 */
function openModal(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (!overlay) return;
    overlay.classList.add('visible');
    document.body.classList.add('modal-open');
}

/**
 * Закрыть оверлей модального окна
 * @param {string} overlayId - ID оверлея
 */
function closeModal(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (!overlay) return;
    overlay.classList.remove('visible');
    document.body.classList.remove('modal-open');
}

// Инициализация закрытия модального окна (для страниц с #modalOverlay)
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

if (modalOverlay) {
    // Закрытие по крестику
    if (modalClose) {
        modalClose.addEventListener('click', () => closeModal('modalOverlay'));
    }

    // Закрытие по клику на фон
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal('modalOverlay');
    });

    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal('modalOverlay');
    });
}
