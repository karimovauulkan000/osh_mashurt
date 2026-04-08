// Картаны Ош шаарынын координаталары боюнча инициализациялоо
const map = L.map('map').setView([40.5133, 72.8161], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Маршруттардын маалыматтары (мисал катары)
const routesData = {
    "101": {
        color: "red",
        schedule: "07:00 - 21:00 (Интервал: 8-10 мүнөт)",
        coords: [
            [40.5500, 72.8000], // Ак-Тилек
            [40.5300, 72.8100], // Борбордук аянт
            [40.5100, 72.8300]  // ХБК
        ]
    },
    "105": {
        color: "blue",
        schedule: "06:30 - 20:30 (Интервал: 12-15 мүнөт)",
        coords: [
            [40.6000, 72.7900], // Аэропорт
            [40.5200, 72.8000], // Автовокзал
            [40.4800, 72.8200]  // Төлөйкөн
        ]
    }
};

let currentPolyline = null;

// Маршрутту алмаштыруу функциясы
document.getElementById('routeSelect').addEventListener('change', function(e) {
    const routeId = e.target.value;
    
    // Эгер мурунку маршрут болсо, аны өчүрүү
    if (currentPolyline) {
        map.removeLayer(currentPolyline);
    }

    if (routesData[routeId]) {
        const route = routesData[routeId];
        
        // Картага жаңы линия чийүү
        currentPolyline = L.polyline(route.coords, {color: route.color}).addTo(map);
        map.fitBounds(currentPolyline.getBounds()); // Картаны маршрутка ылайыктап чоңойтуу

        // Графикти жаңыртуу
        document.getElementById('schedule').innerText = route.schedule;
    } else {
        document.getElementById('schedule').innerText = "Маршрут тандала элек";
    }
});