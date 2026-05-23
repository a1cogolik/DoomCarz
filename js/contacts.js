'use strict';

/* ==============================
   КООРДИНАТЫ АВТОСАЛОНА
   (Кутузовский проспект, Москва)
   ============================== */
const SALON_LAT = 55.7412;
const SALON_LNG = 37.5420;
const SALON_ZOOM = 15;

/* ==============================
   ИНИЦИАЛИЗАЦИЯ КАРТЫ LEAFLET
   ============================== */
const map = L.map('map').setView([SALON_LAT, SALON_LNG], SALON_ZOOM);

// Тёмная тема тайлов через CartoDB Dark Matter
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
}).addTo(map);

/* ==============================
   МАРКЕР АВТОСАЛОНА
   ============================== */
const salonIcon = L.divIcon({
    className: '',
    html: `<div style="
        width:42px;height:42px;
        background:var(--accent, #CE5DCA);
        border:3px solid #fff;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        box-shadow:0 4px 16px rgba(206,93,202,0.5);
        display:flex;align-items:center;justify-content:center;
    ">
        <span style="transform:rotate(45deg);font-size:1.1rem;line-height:1;">🏎</span>
    </div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -46]
});

const salonMarker = L.marker([SALON_LAT, SALON_LNG], { icon: salonIcon }).addTo(map);
salonMarker.bindPopup(`
    <div style="font-family:'Rajdhani',sans-serif;min-width:180px;">
        <strong style="font-size:1.1rem;">Premium Auto</strong><br>
        <span style="color:#999;font-size:0.85rem;">Кутузовский проспект, 32</span><br>
        <span style="color:#999;font-size:0.85rem;">Пн–Вс: 9:00 – 21:00</span>
    </div>
`).openPopup();


/* ==============================
   КНОПКА ПОСТРОИТЬ МАРШРУТ
   ============================== */
const routeBtn = document.getElementById('routeBtn');
const routeStatus = document.getElementById('routeStatus');
let routingControl = null;

if (routeBtn) {
    routeBtn.addEventListener('click', () => {
        routeStatus.style.display = 'block';
        routeStatus.textContent = '⏳ Определяем ваше местоположение...';

        if (!navigator.geolocation) {
            routeStatus.textContent = '❌ Геолокация не поддерживается вашим браузером.';
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                // Удаляем предыдущий маршрут если есть
                if (routingControl) {
                    map.removeControl(routingControl);
                    routingControl = null;
                }

                // Строим маршрут через OSRM (бесплатно, без API-ключа)
                routingControl = L.Routing.control({
                    waypoints: [
                        L.latLng(userLat, userLng),
                        L.latLng(SALON_LAT, SALON_LNG)
                    ],
                    routeWhileDragging: false,
                    addWaypoints: false,
                    draggableWaypoints: false,
                    fitSelectedRoutes: true,
                    show: false, // скрываем текстовые инструкции
                    lineOptions: {
                        styles: [{ color: '#CE5DCA', weight: 5, opacity: 0.8 }]
                    },
                    createMarker: (i, wp) => {
                        const icon = L.divIcon({
                            className: '',
                            html: `<div style="width:14px;height:14px;background:${i === 0 ? '#fff' : '#CE5DCA'};border:3px solid #CE5DCA;border-radius:50%;box-shadow:0 0 8px rgba(206,93,202,0.6);"></div>`,
                            iconSize: [14, 14],
                            iconAnchor: [7, 7]
                        });
                        return L.marker(wp.latLng, { icon });
                    }
                }).addTo(map);

                routingControl.on('routesfound', (e) => {
                    const route = e.routes[0];
                    const km = (route.summary.totalDistance / 1000).toFixed(1);
                    const min = Math.round(route.summary.totalTime / 60);
                    routeStatus.textContent = `🗺 Маршрут построен: ${km} км · примерно ${min} мин`;
                });

                routingControl.on('routingerror', () => {
                    routeStatus.textContent = '❌ Не удалось построить маршрут. Попробуйте позже.';
                });
            },
            (err) => {
                if (err.code === err.PERMISSION_DENIED) {
                    routeStatus.textContent = '❌ Доступ к геолокации запрещён. Разрешите его в настройках браузера.';
                } else {
                    routeStatus.textContent = '❌ Не удалось определить местоположение.';
                }
            },
            { timeout: 10000 }
        );
    });
}
