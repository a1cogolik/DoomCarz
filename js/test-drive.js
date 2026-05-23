'use strict';

/* ==============================
   ССЫЛКИ НА ЭЛЕМЕНТЫ
   ============================== */
const form = document.getElementById('testDriveForm');
const formSuccess = document.getElementById('formSuccess');
const appsTableBody = document.getElementById('appsTableBody');
const tableWrap = document.getElementById('tableWrap');
const noApps = document.getElementById('noApps');
const clearAppsBtn = document.getElementById('clearApps');
const clearBtnWrap = document.getElementById('clearBtnWrap');

const LS_KEY = 'premiumAutoApps';

/* ==============================
   УТИЛИТЫ ВАЛИДАЦИИ
   ============================== */

/**
 * Показать ошибку у поля
 * @param {HTMLElement} field - поле ввода
 * @param {string} errId - ID элемента с ошибкой
 */
function showError(field, errId) {
    field.classList.add('error');
    const errEl = document.getElementById(errId);
    if (errEl) errEl.classList.add('visible');
}

/**
 * Убрать ошибку у поля
 * @param {HTMLElement} field - поле ввода
 * @param {string} errId - ID элемента с ошибкой
 */
function clearError(field, errId) {
    field.classList.remove('error');
    const errEl = document.getElementById(errId);
    if (errEl) errEl.classList.remove('visible');
}

/**
 * Валидация всей формы
 * @returns {boolean} - true если форма валидна
 */
function validateForm() {
    let valid = true;

    // Фамилия
    const lastName = document.getElementById('lastName');
    if (!lastName.value.trim()) {
        showError(lastName, 'err-lastName'); valid = false;
    } else {
        clearError(lastName, 'err-lastName');
    }

    // Имя
    const firstName = document.getElementById('firstName');
    if (!firstName.value.trim()) {
        showError(firstName, 'err-firstName'); valid = false;
    } else {
        clearError(firstName, 'err-firstName');
    }

    // Отчество
    const middleName = document.getElementById('middleName');
    if (!middleName.value.trim()) {
        showError(middleName, 'err-middleName'); valid = false;
    } else {
        clearError(middleName, 'err-middleName');
    }

    // Телефон
    const phone = document.getElementById('phone');
    const phoneRegex = /^(\+7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;
    if (!phoneRegex.test(phone.value.trim())) {
        showError(phone, 'err-phone'); valid = false;
    } else {
        clearError(phone, 'err-phone');
    }

    // Email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError(email, 'err-email'); valid = false;
    } else {
        clearError(email, 'err-email');
    }

    // Дата рождения
    const birthdate = document.getElementById('birthdate');
    if (!birthdate.value) {
        showError(birthdate, 'err-birthdate'); valid = false;
    } else {
        clearError(birthdate, 'err-birthdate');
    }

    // Марка авто
    const carBrand = document.getElementById('carBrand');
    if (!carBrand.value) {
        showError(carBrand, 'err-carBrand'); valid = false;
    } else {
        clearError(carBrand, 'err-carBrand');
    }

    // Дата тест-драйва
    const driveDate = document.getElementById('driveDate');
    if (!driveDate.value) {
        showError(driveDate, 'err-driveDate'); valid = false;
    } else {
        clearError(driveDate, 'err-driveDate');
    }

    // Время
    const driveTime = document.getElementById('driveTime');
    if (!driveTime.value) {
        showError(driveTime, 'err-driveTime'); valid = false;
    } else {
        clearError(driveTime, 'err-driveTime');
    }

    // Водительское удостоверение
    const licenseInputs = form.querySelectorAll('input[name="license"]');
    const licenseChecked = Array.from(licenseInputs).some(inp => inp.checked);
    const licenseErr = document.getElementById('err-license');
    if (!licenseChecked) {
        if (licenseErr) licenseErr.classList.add('visible');
        valid = false;
    } else {
        if (licenseErr) licenseErr.classList.remove('visible');
    }

    // Стаж
    const experience = document.getElementById('experience');
    const expVal = Number(experience.value);
    if (experience.value === '' || expVal < 0 || expVal > 50) {
        showError(experience, 'err-experience'); valid = false;
    } else {
        clearError(experience, 'err-experience');
    }

    // Пожелания
    const wishes = document.getElementById('wishes');
    if (!wishes.value.trim()) {
        showError(wishes, 'err-wishes'); valid = false;
    } else {
        clearError(wishes, 'err-wishes');
    }

    return valid;
}

/* ==============================
   СОХРАНЕНИЕ ЗАЯВКИ В LOCALSTORAGE
   ============================== */

/**
 * Получить список заявок из localStorage
 * @returns {Array} - массив заявок
 */
function getApps() {
    try {
        return JSON.parse(localStorage.getItem(LS_KEY)) || [];
    } catch {
        return [];
    }
}

/**
 * Сохранить список заявок в localStorage
 * @param {Array} apps - массив заявок
 */
function saveApps(apps) {
    localStorage.setItem(LS_KEY, JSON.stringify(apps));
}

/**
 * Сформировать объект заявки из данных формы
 * @returns {Object} - объект заявки
 */
function collectFormData() {
    const licenseVal = form.querySelector('input[name="license"]:checked')?.value || '';
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2,'0')}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    return {
        lastName: document.getElementById('lastName').value.trim(),
        firstName: document.getElementById('firstName').value.trim(),
        middleName: document.getElementById('middleName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        birthdate: document.getElementById('birthdate').value,
        carBrand: document.getElementById('carBrand').value,
        driveDate: document.getElementById('driveDate').value,
        driveTime: document.getElementById('driveTime').value,
        license: licenseVal,
        experience: document.getElementById('experience').value,
        wishes: document.getElementById('wishes').value.trim(),
        submittedAt: dateStr
    };
}

/* ==============================
   УДАЛЕНИЕ ОДНОЙ ЗАЯВКИ
   ============================== */

/**
 * Удалить заявку по индексу
 * @param {number} index - индекс заявки в массиве
 */
function deleteApp(index) {
    const apps = getApps();
    apps.splice(index, 1);
    saveApps(apps);
    renderTable();
}

/* ==============================
   ОТРИСОВКА ТАБЛИЦЫ ЗАЯВОК
   ============================== */
function renderTable() {
    const apps = getApps();

    if (apps.length === 0) {
        if (noApps) noApps.style.display = 'block';
        if (tableWrap) tableWrap.style.display = 'none';
        if (clearBtnWrap) clearBtnWrap.style.display = 'none';
        return;
    }

    if (noApps) noApps.style.display = 'none';
    if (tableWrap) tableWrap.style.display = 'block';
    if (clearBtnWrap) clearBtnWrap.style.display = 'block';

    if (!appsTableBody) return;
    appsTableBody.innerHTML = '';

    apps.forEach((app, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${app.lastName} ${app.firstName}</td>
            <td>${app.phone}</td>
            <td>${app.carBrand}</td>
            <td>${app.submittedAt}</td>
            <td>
                <button class="delete-app-btn" data-index="${index}" title="Удалить заявку">🗑</button>
            </td>
        `;

        // Вешаем обработчик на кнопку удаления
        tr.querySelector('.delete-app-btn').addEventListener('click', (e) => {
            e.stopPropagation(); // чтобы клик не всплывал на строку
            deleteApp(index);
        });

        appsTableBody.appendChild(tr);
    });
}

/* ==============================
   ОБРАБОТЧИК ОТПРАВКИ ФОРМЫ
   ============================== */
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        // Сохраняем в localStorage
        const apps = getApps();
        apps.push(collectFormData());
        saveApps(apps);

        // Очищаем форму
        form.reset();

        // Показываем сообщение об успехе
        if (formSuccess) formSuccess.classList.add('visible');

        // Прячем через 5 секунд
        setTimeout(() => {
            if (formSuccess) formSuccess.classList.remove('visible');
        }, 5000);

        // Перерисовываем таблицу
        renderTable();

        // Скроллим к таблице
        document.querySelector('.table-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

/* ==============================
   КНОПКА ОЧИСТКИ ЗАЯВОК
   ============================== */
if (clearAppsBtn) {
    clearAppsBtn.addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите удалить все заявки? Это действие необратимо.')) {
            localStorage.removeItem(LS_KEY);
            renderTable();
        }
    });
}

/* ==============================
   ИНИЦИАЛИЗАЦИЯ: ПОКАЗАТЬ ТАБЛИЦУ ПРИ ЗАГРУЗКЕ
   ============================== */
renderTable();
