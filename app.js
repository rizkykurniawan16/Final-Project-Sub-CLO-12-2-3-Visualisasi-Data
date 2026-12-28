// Sumber: Our World in Data (CO2 dataset), berbasis Global Carbon Budget 2026.
// Satuan juta ton CO2 per tahun, 1990-2025. "lainnya" = semen + flaring. null = data tidak tersedia.
const TAHUN = Array.from({ length: 36 }, (_, i) => 1990 + i);

const EMISI = {
  "Indonesia": {
    batubara: [6.95, 13.52, 12.51, 21.31, 26.65, 25.18, 27.56, 29.39, 32.07, 37.16, 50.91, 64.63, 66.67, 89.49, 82.22, 94.22, 111.64, 140.07, 121.84, 128.27, 152.67, 181.28, 187.17, 164.22, 173.58, 197.81, 206.33, 221.09, 262.22, 315.4, 300.52, 303.15, 404.57, 399.05, 436.05, 462.81],
    minyak: [89.66, 99.65, 114.79, 114.67, 110.85, 111.55, 123.74, 142.25, 142.88, 149.5, 158.51, 168.51, 160.1, 165.62, 178.01, 180.08, 158.58, 172.7, 164.81, 188.18, 199.69, 216.09, 223.24, 234.41, 231.27, 228.64, 216.44, 231.33, 225.88, 228.46, 209.71, 212.88, 232.82, 223.84, 229.29, 233.42],
    gas: [44.06, 43.49, 52.37, 57.66, 60.31, 64.57, 78.99, 82.04, 48.03, 83.65, 48.59, 61.16, 59.76, 62.66, 61.88, 54.45, 57.43, 57.08, 60.31, 64.54, 73.73, 81.55, 80.06, 64.75, 62.42, 94.25, 91.19, 84.34, 84.15, 87.91, 81.22, 83.76, 84.01, 87.16, 94.83, 92.66],
    lainnya: [16.71, 20.04, 21.46, 23.23, 23.31, 22.76, 24.99, 27.72, 23.18, 22.86, 24.74, 26.9, 24.93, 24.43, 24.71, 23.93, 24.8, 24.21, 24.92, 24.55, 23.3, 25.1, 27.37, 27.94, 28.47, 28.08, 31.2, 32.4, 33.75, 33.88, 31.52, 32.56, 30.35, 32.8, 31.74, 32.92]
  },
  "Vietnam": {
    batubara: [11.06, 12.0, 10.98, 8.9, 10.91, 12.55, 14.75, 21.53, 21.68, 20.03, 20.72, 24.95, 27.49, 31.97, 34.79, 39.46, 42.74, 36.46, 43.64, 45.49, 47.46, 59.55, 52.31, 56.56, 78.15, 97.9, 106.91, 108.3, 145.06, 191.61, 200.9, 191.92, 177.25, 191.96, 210.38, 216.53],
    minyak: [9.3, 8.2, 8.95, 12.27, 13.32, 13.44, 16.11, 18.52, 19.29, 20.63, 23.33, 25.81, 28.82, 29.96, 34.25, 34.72, 33.27, 38.52, 41.15, 44.35, 50.72, 49.0, 46.25, 46.93, 51.63, 63.42, 59.87, 58.3, 66.65, 71.36, 69.09, 65.47, 73.99, 78.6, 84.84, 87.95],
    gas: [0.01, 0.0, 0.0, 0.0, 0.0, 0.42, 0.63, 1.14, 1.9, 2.16, 3.06, 2.56, 4.1, 5.21, 8.76, 9.39, 11.21, 12.48, 13.9, 15.37, 18.05, 16.28, 17.96, 18.72, 19.6, 20.46, 20.37, 17.88, 18.55, 18.91, 16.93, 14.44, 15.51, 14.82, 12.61, 11.9],
    lainnya: [1.12, 1.33, 1.77, 1.85, 3.25, 3.93, 4.12, 4.44, 5.24, 6.12, 6.96, 7.9, 9.3, 10.58, 11.5, 13.13, 13.28, 15.13, 16.34, 20.29, 24.75, 29.24, 29.17, 31.71, 33.94, 35.45, 37.75, 43.85, 50.6, 57.44, 60.79, 62.62, 56.62, 45.19, 49.62, 58.3]
  },
  "Malaysia": {
    batubara: [5.41, 6.07, 6.32, 5.39, 6.23, 6.33, 7.74, 6.38, 6.28, 5.21, 7.87, 9.93, 12.55, 18.21, 31.72, 26.11, 26.63, 29.94, 38.04, 46.59, 55.34, 55.55, 59.87, 57.99, 57.87, 66.75, 71.52, 78.96, 84.59, 80.14, 94.07, 86.46, 90.56, 89.14, 90.69, 94.59],
    minyak: [36.11, 40.49, 44.92, 51.32, 53.37, 56.07, 59.93, 71.39, 60.99, 58.55, 59.86, 69.22, 69.25, 72.92, 80.9, 80.19, 72.89, 80.2, 75.59, 70.6, 75.03, 74.87, 76.19, 88.0, 90.29, 77.99, 75.08, 79.16, 78.83, 84.78, 63.38, 64.95, 81.29, 89.53, 92.11, 94.12],
    gas: [6.84, 13.29, 16.0, 22.03, 22.39, 42.01, 36.25, 35.44, 35.94, 37.96, 49.67, 48.58, 49.03, 61.88, 59.22, 64.08, 69.55, 65.44, 72.63, 65.44, 60.81, 64.78, 66.29, 82.28, 82.56, 77.21, 73.52, 70.43, 84.26, 89.76, 83.74, 97.6, 104.89, 101.09, 107.41, 106.43],
    lainnya: [6.31, 6.64, 6.45, 9.02, 6.63, 6.62, 7.6, 8.57, 7.86, 8.0, 9.18, 8.9, 9.76, 11.07, 11.13, 10.98, 11.67, 11.25, 11.97, 11.47, 9.83, 11.19, 12.19, 13.65, 15.13, 15.65, 14.55, 13.77, 12.88, 12.57, 7.52, 8.38, 7.96, 8.44, 9.97, 11.27]
  },
  "Thailand": {
    batubara: [16.59, 19.43, 20.79, 23.11, 26.66, 30.34, 36.78, 38.02, 30.64, 32.37, 33.1, 36.81, 39.24, 39.9, 44.76, 48.33, 51.31, 57.8, 62.25, 62.4, 64.01, 65.35, 68.16, 67.15, 73.79, 72.14, 73.6, 73.82, 78.56, 70.06, 74.8, 76.65, 69.81, 59.33, 60.22, 58.26],
    minyak: [53.22, 56.49, 62.42, 70.67, 78.42, 88.78, 96.92, 95.44, 85.42, 84.65, 79.35, 75.17, 78.94, 83.86, 91.75, 90.84, 87.31, 84.63, 78.48, 79.82, 80.78, 84.61, 90.83, 91.38, 91.14, 95.22, 98.92, 101.15, 102.33, 103.65, 96.31, 90.92, 105.83, 104.34, 105.34, 104.61],
    gas: [10.28, 13.13, 14.07, 16.01, 18.25, 18.96, 22.27, 28.15, 30.15, 33.86, 39.32, 42.53, 46.47, 49.47, 52.1, 54.46, 55.58, 59.25, 63.7, 67.51, 77.34, 76.02, 83.61, 85.5, 87.09, 88.91, 87.76, 85.29, 84.33, 85.27, 78.28, 77.92, 75.53, 81.42, 84.09, 78.56],
    lainnya: [5.26, 4.88, 6.7, 9.82, 11.05, 12.72, 14.37, 15.99, 11.03, 13.36, 12.74, 14.5, 16.34, 14.6, 15.31, 16.92, 17.67, 18.29, 16.19, 15.62, 15.43, 15.36, 15.96, 15.95, 16.5, 16.73, 19.24, 18.64, 18.64, 18.5, 18.85, 16.76, 16.0, 15.82, 14.56, 15.03]
  },
  "Filipina": {
    batubara: [3.16, 3.69, 3.87, 3.81, 3.76, 4.25, 5.45, 6.34, 6.41, 11.42, 15.85, 16.18, 14.1, 14.68, 15.96, 18.63, 17.51, 21.54, 25.11, 23.96, 27.77, 30.52, 31.93, 39.51, 42.04, 45.82, 50.68, 60.93, 64.17, 68.89, 69.31, 74.71, 75.35, 89.17, 95.69, 86.69],
    minyak: [35.41, 36.7, 41.58, 41.74, 46.24, 51.15, 50.0, 56.98, 55.9, 50.99, 51.0, 50.08, 47.08, 45.08, 46.51, 41.98, 38.66, 36.65, 39.24, 38.68, 41.65, 39.03, 41.49, 41.53, 43.57, 50.84, 54.53, 56.94, 58.46, 56.25, 47.28, 50.69, 57.94, 57.02, 59.67, 61.0],
    gas: [null, null, null, null, 0.01, 0.01, 0.02, 0.01, 0.02, 0.01, 0.02, 0.26, 3.27, 4.97, 4.76, 6.3, 5.21, 7.08, 7.45, 7.5, 7.07, 7.63, 7.31, 6.74, 7.09, 6.66, 7.63, 7.53, 8.4, 8.46, 7.68, 6.58, 6.1, 5.91, 8.64, 10.99],
    lainnya: [2.65, 2.86, 2.74, 3.25, 3.91, 4.26, 4.97, 5.82, 5.07, 4.9, 4.63, 3.3, 5.08, 4.82, 4.79, 5.43, 4.28, 4.76, 4.82, 5.46, 5.81, 5.82, 6.74, 7.19, 7.66, 8.63, 8.24, 9.24, 9.8, 9.77, 8.12, 9.52, 10.1, 10.55, 10.54, 10.53]
  },
  "Singapura": {
    batubara: [0.08, 0.04, 0.07, 0.07, 0.09, 0.04, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.03, 0.04, 0.04, 0.03, 0.06, 0.03, 0.03, 0.05, 0.03, 0.1, 1.0, 1.47, 1.54, 1.62, 3.4, 1.81, 1.74, 1.64, 1.76, 2.22, 1.8, 1.62, 1.82],
    minyak: [45.63, 46.25, 48.29, 48.83, 58.81, 39.6, 47.79, 58.17, 47.81, 49.5, 35.06, 34.94, 34.07, 29.94, 29.66, 29.18, 29.59, 29.29, 28.4, 28.16, 30.89, 33.66, 31.43, 28.47, 27.81, 29.1, 28.14, 27.34, 28.8, 27.07, 24.95, 27.89, 26.85, 29.01, 30.57, 30.56],
    gas: [null, null, 0.92, 2.73, 3.25, 3.38, 3.02, 2.98, 3.26, 2.65, 2.71, 4.09, 6.64, 10.26, 12.1, 11.48, 12.37, 13.25, 13.56, 13.71, 14.86, 15.01, 16.27, 18.32, 19.21, 19.56, 20.05, 20.16, 20.58, 20.89, 21.11, 21.55, 21.33, 20.14, 21.52, 21.76],
    lainnya: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]
  }
};

// Emisi per orang tahun 2025, ton CO2 per orang.
const PER_KAPITA = [
  { negara: "Brunei", nilai: 23.2 },
  { negara: "Singapura", nilai: 9.22 },
  { negara: "Malaysia", nilai: 8.52 },
  { negara: "Vietnam", nilai: 3.69 },
  { negara: "Thailand", nilai: 3.58 },
  { negara: "Laos", nilai: 3.06 },
  { negara: "Indonesia", nilai: 2.88 },
  { negara: "Kamboja", nilai: 1.55 },
  { negara: "Filipina", nilai: 1.45 },
  { negara: "Myanmar", nilai: 0.64 },
  { negara: "Timor-Leste", nilai: 0.47 }
];

const SUMBER = [
  { kunci: "batubara", nama: "Batu bara", warna: "#2b2f33" },
  { kunci: "minyak", nama: "Minyak", warna: "#c8551b" },
  { kunci: "gas", nama: "Gas", warna: "#2b7fb5" },
  { kunci: "lainnya", nama: "Lainnya", warna: "#a3abb0" }
];

const angka = (n, desimal = 1) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: desimal, maximumFractionDigits: desimal });

Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
Chart.defaults.font.size = 13;
Chart.defaults.color = "#4a5257";
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.plugins.tooltip.backgroundColor = "#59636a";

// Chart 1: tren emisi per sumber
const chartTren = new Chart(document.getElementById("chartTren"), {
  type: "line",
  data: {
    labels: TAHUN,
    datasets: SUMBER.map((s) => ({
      label: s.nama,
      data: [],
      borderColor: s.warna,
      backgroundColor: s.warna,
      borderWidth: 2.5,
      pointRadius: 0,
      pointHoverRadius: 5,
      tension: 0.2
    }))
  },
  options: {
    interaction: { mode: "index", intersect: false },
    scales: {
      x: { grid: { display: false }, ticks: { maxTicksLimit: 8, maxRotation: 0 } },
      y: { beginAtZero: true, title: { display: true, text: "Juta ton CO₂" }, grid: { color: "#e6eaec" } }
    },
    plugins: {
      legend: { position: "top", align: "start", labels: { boxWidth: 14, boxHeight: 14 } },
      tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${angka(c.parsed.y)} juta ton` } }
    }
  }
});

// Chart 2: komposisi emisi tahun 2025
const chartKomposisi = new Chart(document.getElementById("chartKomposisi"), {
  type: "doughnut",
  data: {
    labels: [],
    datasets: [{ data: [], backgroundColor: SUMBER.map((s) => s.warna), borderColor: "#fff", borderWidth: 2 }]
  },
  options: {
    cutout: "58%",
    plugins: {
      legend: { position: "bottom", labels: { boxWidth: 14, boxHeight: 14 } },
      tooltip: { callbacks: { label: (c) => ` ${angka(c.parsed)} juta ton` } }
    }
  }
});

// Chart 3: emisi per orang di ASEAN
new Chart(document.getElementById("chartPerKapita"), {
  type: "bar",
  data: {
    labels: PER_KAPITA.map((p) => p.negara),
    datasets: [{
      data: PER_KAPITA.map((p) => p.nilai),
      backgroundColor: PER_KAPITA.map((p) => (p.negara === "Indonesia" ? "#c8551b" : "#b4bdc2")),
      borderRadius: 3
    }]
  },
  options: {
    indexAxis: "y",
    scales: {
      x: { beginAtZero: true, title: { display: true, text: "Ton CO₂ per orang" }, grid: { color: "#e6eaec" } },
      y: { grid: { display: false }, ticks: { autoSkip: false } }
    },
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => ` ${angka(c.parsed.x, 2)} ton per orang` } }
    }
  }
});

// Filter negara: memperbarui chart 1 dan chart 2
const pilihNegara = document.getElementById("negara");
Object.keys(EMISI).forEach((n) => pilihNegara.add(new Option(n, n)));

function tampilkan(negara) {
  const data = EMISI[negara];
  document.querySelectorAll(".nama-negara").forEach((el) => (el.textContent = negara));

  SUMBER.forEach((s, i) => (chartTren.data.datasets[i].data = data[s.kunci]));
  chartTren.update();

  const terbaru = SUMBER.map((s) => data[s.kunci].at(-1) ?? 0);
  const total = terbaru.reduce((a, b) => a + b, 0);
  chartKomposisi.data.labels = SUMBER.map((s, i) => `${s.nama} ${angka((terbaru[i] / total) * 100)}%`);
  chartKomposisi.data.datasets[0].data = terbaru;
  chartKomposisi.update();
}

pilihNegara.addEventListener("change", () => tampilkan(pilihNegara.value));
pilihNegara.value = "Indonesia";
tampilkan("Indonesia");
