document.addEventListener("DOMContentLoaded", function () {

  const el = {
    pm25: document.getElementById("pm25"),
    status: document.getElementById("status"),
    jumlah: document.getElementById("jumlah"),
    weatherTemp: document.getElementById("weatherTemp"),
    weatherHum: document.getElementById("weatherHum"),
    lastUpdate: document.getElementById("lastUpdate"),
    table: document.getElementById("tableData"),
    dropdown: document.getElementById("filterLokasi"),
    barCanvas: document.getElementById("barChart"),
    lineCanvas: document.getElementById("lineChart"),
    forecastCanvas: document.getElementById("forecastChart")
  };

  const AIR_API = "https://api.openaq.org/v2/latest?country=ID&parameter=pm25";
  const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&current_weather=true&hourly=relativehumidity_2m";

  const fallbackData = [
    { location: "Bundaran HI", value: 60, lat: -6.195, lon: 106.823 },
    { location: "Kelapa Gading", value: 55, lat: -6.158, lon: 106.905 },
    { location: "Jagakarsa", value: 50, lat: -6.334, lon: 106.821 },
    { location: "Lubang Buaya", value: 58, lat: -6.290, lon: 106.900 },
    { location: "Kebon Jeruk", value: 57, lat: -6.200, lon: 106.760 },
    { location: "Cempaka Putih", value: 52, lat: -6.190, lon: 106.850 },
    { location: "Pancoran", value: 54, lat: -6.275, lon: 106.845 },
    { location: "Setiabudi", value: 51, lat: -6.220, lon: 106.820 },
    { location: "Tebet", value: 53, lat: -6.230, lon: 106.840 },
    { location: "Senayan", value: 49, lat: -6.225, lon: 106.800 },
    { location: "Pluit", value: 48, lat: -6.130, lon: 106.790 },
    { location: "Mangga Dua", value: 55, lat: -6.140, lon: 106.830 },
    { location: "Cilandak", value: 50, lat: -6.285, lon: 106.800 },
    { location: "Tanah Abang", value: 57, lat: -6.180, lon: 106.820 },
    { location: "Kuningan", value: 52, lat: -6.210, lon: 106.830 }
  ];

  let originalData = [];
  let map = null;
  let markers = [];
  let barChart = null;
  let lineChart = null;
  let forecastChart = null;

  let currentAveragePM25 = 0;
  let currentTemperature = 30;
  let currentHumidity = 80;

  let predictedPM25Value = 0;
  let predictedTempValue = 0;
  let predictedHumValue = 0;

  function getStatus(pm25) {
    if (pm25 <= 15) return "Baik";
    if (pm25 <= 35) return "Sedang";
    if (pm25 <= 75) return "Tidak Sehat";
    return "Berbahaya";
  }

  function getStatusClass(pm25) {
    if (pm25 <= 15) return "status-baik";
    if (pm25 <= 35) return "status-sedang";
    return "status-buruk";
  }

  function getMarkerColor(pm25) {
    if (pm25 <= 15) return "green";
    if (pm25 <= 35) return "orange";
    return "red";
  }

  function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 2) return "🌤️";
    if (code === 3) return "☁️";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";
    return "🌡️";
  }

  function formatTime() {
    return new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function filterData(data, selected) {
    return selected === "all"
      ? data
      : data.filter(d => d.location === selected);
  }

  function generateWeeklyTrend(location, currentValue) {
    const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

    return days.map((day, i) => {
      const variation = Math.sin(i + currentValue) * 6;
      const value = Math.max(5, currentValue + variation);

      return {
        day: day,
        value: Number(value.toFixed(2)),
        location: location
      };
    });
  }

  function generateTomorrowPrediction(avgPM25) {
    const pm25El = document.getElementById("predictedPM25");
    const statusEl = document.getElementById("predictedStatus");
    const tempEl = document.getElementById("predictedTemp");
    const humEl = document.getElementById("predictedHum");

    if (!pm25El || !statusEl || !tempEl || !humEl || !el.forecastCanvas) return;

    const temp = Number(currentTemperature) || 30;
    const hum = Number(currentHumidity) || 80;

    predictedPM25Value = Number(
      (avgPM25 + (hum > 80 ? 4 : 2) - (temp > 32 ? 1 : 0)).toFixed(2)
    );

    predictedTempValue = Number((temp + 0.5).toFixed(1));
    predictedHumValue = Math.min(100, Number((hum + 2).toFixed(0)));

    pm25El.innerText = `${predictedPM25Value} µg/m³`;
    statusEl.innerText = `Status: ${getStatus(predictedPM25Value)}`;
    tempEl.innerText = `${predictedTempValue}°C`;
    humEl.innerText = `${predictedHumValue}%`;

    if (forecastChart) forecastChart.destroy();

    forecastChart = new Chart(el.forecastCanvas, {
      type: "bar",
      data: {
        labels: [
          "PM2.5 Hari Ini",
          "PM2.5 Besok",
          "Suhu Besok",
          "Kelembaban Besok"
        ],
        datasets: [{
          label: "Prediksi AI",
          data: [
            Number(avgPM25.toFixed(2)),
            predictedPM25Value,
            predictedTempValue,
            predictedHumValue
          ],
          backgroundColor: [
            "#ff3b3b",
            "#ff9800",
            "#2196f3",
            "#00b894"
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  window.askAI = function (questionType) {
    const aiAnswer = document.getElementById("aiAnswer");
    if (!aiAnswer) return;

    const statusBesok = getStatus(predictedPM25Value);

    if (questionType === "travel") {
      if (predictedPM25Value <= 35) {
        aiAnswer.innerText =
          `Menurut AI, bepergian ke Jakarta besok masih cukup aman. Prediksi PM2.5 besok adalah ${predictedPM25Value} µg/m³ dengan status ${statusBesok}.`;
      } else if (predictedPM25Value <= 75) {
        aiAnswer.innerText =
          `Menurut AI, bepergian ke Jakarta besok masih bisa dilakukan, tetapi perlu memakai masker. Prediksi PM2.5 besok adalah ${predictedPM25Value} µg/m³ dengan status ${statusBesok}.`;
      } else {
        aiAnswer.innerText =
          `Menurut AI, perjalanan ke Jakarta besok sebaiknya ditunda jika tidak mendesak karena prediksi kualitas udara berada pada status ${statusBesok}.`;
      }
    }

    if (questionType === "action") {
      if (predictedPM25Value <= 35) {
        aiAnswer.innerText =
          "AI menyarankan tetap menjaga kesehatan, membawa masker cadangan, dan menikmati aktivitas di Jakarta dengan normal.";
      } else if (predictedPM25Value <= 75) {
        aiAnswer.innerText =
          "AI menyarankan menggunakan masker, mengurangi aktivitas luar ruangan, dan memilih transportasi tertutup.";
      } else {
        aiAnswer.innerText =
          "AI menyarankan tetap berada di dalam ruangan, menggunakan masker berkualitas baik, dan menunda aktivitas luar ruangan.";
      }
    }
  };

  function initMap() {
    if (map || typeof L === "undefined") return;

    map = L.map("map").setView([-6.2, 106.8], 11);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap"
    }).addTo(map);
  }

  function updateMap(data) {
    if (!map) return;

    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    data.forEach(item => {
      if (!item.lat || !item.lon) return;

      const marker = L.circleMarker([item.lat, item.lon], {
        radius: 9,
        color: getMarkerColor(item.value),
        fillColor: getMarkerColor(item.value),
        fillOpacity: 0.7
      })
        .addTo(map)
        .bindPopup(`
          <b>${item.location}</b><br>
          PM2.5: ${item.value} µg/m³<br>
          Status: ${getStatus(item.value)}
        `);

      markers.push(marker);
    });
  }

  function updateCharts(data) {
    if (barChart) barChart.destroy();
    if (lineChart) lineChart.destroy();

    barChart = new Chart(el.barCanvas, {
      type: "bar",
      data: {
        labels: originalData.map(d => d.location),
        datasets: [{
          label: "PM2.5 (µg/m³)",
          data: originalData.map(d => d.value),
          backgroundColor: originalData.map(d => getMarkerColor(d.value))
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });

    let selectedLocation = el.dropdown.value;
    let selectedData;

    if (selectedLocation === "all") {
      selectedData = originalData[0];
      selectedLocation = selectedData.location;
    } else {
      selectedData = originalData.find(d => d.location === selectedLocation);
    }

    if (!selectedData) return;

    const weeklyTrendData = generateWeeklyTrend(selectedLocation, selectedData.value);

    lineChart = new Chart(el.lineCanvas, {
      type: "line",
      data: {
        labels: weeklyTrendData.map(d => d.day),
        datasets: [{
          label: `Tren PM2.5 - ${selectedLocation}`,
          data: weeklyTrendData.map(d => d.value),
          tension: 0.35,
          fill: true,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: "PM2.5"
            }
          },
          x: {
            title: {
              display: true,
              text: "7 Hari Terakhir"
            }
          }
        }
      }
    });
  }

  function renderDashboard(data) {
    if (!data || data.length === 0) {
      el.table.innerHTML = `<tr><td colspan="4">Data tidak tersedia</td></tr>`;
      return;
    }

    const total = data.reduce((sum, d) => sum + d.value, 0);
    const avg = total / data.length;

    currentAveragePM25 = avg;

    el.pm25.innerText = avg.toFixed(2);
    el.status.innerText = getStatus(avg);
    el.jumlah.innerText = `${data.length} Lokasi`;
    el.lastUpdate.innerText = `Update: ${formatTime()}`;

    generateTomorrowPrediction(avg);

    el.table.innerHTML = "";

    data.forEach((item, i) => {
      el.table.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>${item.location}</td>
          <td>${item.value} µg/m³</td>
          <td>
            <span class="status-badge ${getStatusClass(item.value)}">
              ${getStatus(item.value)}
            </span>
          </td>
        </tr>
      `;
    });

    updateCharts(data);
    initMap();
    updateMap(data);
  }

  function updateDropdown(data) {
    const currentValue = el.dropdown.value || "all";

    el.dropdown.innerHTML = `<option value="all">Semua Lokasi</option>`;

    [...new Set(data.map(d => d.location))].forEach(loc => {
      el.dropdown.innerHTML += `<option value="${loc}">${loc}</option>`;
    });

    el.dropdown.value = currentValue;
  }

  el.dropdown.addEventListener("change", function () {
    renderDashboard(filterData(originalData, el.dropdown.value));
  });

  function loadAir() {
    fetch(AIR_API)
      .then(res => res.json())
      .then(result => {
        let pm25Data = [];

        if (result?.results) {
          result.results.forEach(loc => {
            if (loc.city?.toLowerCase().includes("jakarta")) {
              loc.measurements.forEach(m => {
                if (m.parameter === "pm25") {
                  pm25Data.push({
                    location: loc.location,
                    value: Number(m.value),
                    lat: loc.coordinates?.latitude || null,
                    lon: loc.coordinates?.longitude || null
                  });
                }
              });
            }
          });
        }

        if (pm25Data.length < 15) {
          fallbackData.forEach(fb => {
            if (!pm25Data.find(d => d.location === fb.location)) {
              pm25Data.push(fb);
            }
          });
        }

        originalData = pm25Data;
        updateDropdown(originalData);
        renderDashboard(filterData(originalData, el.dropdown.value));
      })
      .catch(() => {
        originalData = fallbackData;
        updateDropdown(originalData);
        renderDashboard(filterData(originalData, el.dropdown.value));
      });
  }

  function loadWeather() {
    fetch(WEATHER_API)
      .then(res => res.json())
      .then(data => {
        const temp = data.current_weather?.temperature ?? 30;
        const code = data.current_weather?.weathercode ?? 0;
        const hum = data.hourly?.relativehumidity_2m?.[0] ?? 80;

        currentTemperature = temp;
        currentHumidity = hum;

        el.weatherTemp.innerText = `${getWeatherIcon(code)} ${temp}°C`;
        el.weatherHum.innerText = `${hum}%`;

        generateTomorrowPrediction(currentAveragePM25);
      })
      .catch(() => {
        el.weatherTemp.innerText = "Tidak tersedia";
        el.weatherHum.innerText = "-";
      });
  }

  loadAir();
  loadWeather();

  setInterval(function () {
    loadAir();
    loadWeather();
  }, 30000);

});