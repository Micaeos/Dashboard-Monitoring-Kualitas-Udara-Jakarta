# Dashboard Monitoring Kualitas Udara Jakarta

Dashboard Monitoring Kualitas Udara Jakarta adalah aplikasi berbasis web yang digunakan untuk menampilkan kondisi kualitas udara di wilayah Jakarta secara interaktif. Dashboard ini menampilkan data PM2.5, suhu, kelembaban, peta lokasi pemantauan, grafik perbandingan, tren kualitas udara, serta fitur AI sederhana untuk memberikan prediksi kondisi udara dan cuaca keesokan hari.

## Tujuan Proyek

Proyek ini dibuat untuk membantu pengguna memahami kondisi kualitas udara di Jakarta secara lebih mudah melalui visualisasi data. Dashboard ini juga dapat digunakan sebagai media informasi bagi warga atau pengunjung yang ingin mengetahui apakah kondisi udara Jakarta aman untuk aktivitas luar ruangan.

## Fitur Utama

- Menampilkan rata-rata PM2.5 di wilayah Jakarta.
- Menampilkan status kualitas udara: Baik, Sedang, Tidak Sehat, dan Berbahaya.
- Menampilkan suhu dan kelembaban Jakarta secara real-time.
- Menampilkan jumlah lokasi pemantauan.
- Menampilkan grafik perbandingan PM2.5 antar lokasi.
- Menampilkan tren PM2.5 selama 7 hari terakhir berdasarkan lokasi.
- Menampilkan peta sebaran kualitas udara menggunakan Leaflet.
- Menampilkan tabel data lokasi pemantauan.
- Menyediakan informasi edukatif tentang PM2.5.
- Menyediakan fitur AI untuk prediksi PM2.5, suhu, dan kelembaban keesokan hari.
- Menyediakan tombol tanya AI untuk saran perjalanan dan tindakan yang perlu dilakukan.

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Chart.js
- Leaflet.js
- OpenAQ API
- Open-Meteo API

## Struktur File

```bash
Dashboard-Monitoring-Kualitas-Udara-Jakarta/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Penjelasan Struktur

### 1. index.html

File `index.html` berfungsi sebagai struktur utama halaman dashboard. Di dalam file ini terdapat beberapa bagian utama, yaitu:

- Header dashboard
- Kartu ringkasan data
- Filter lokasi
- Grafik PM2.5
- Peta Jakarta
- Tabel data lokasi
- Informasi PM2.5
- Fitur AI prediksi kualitas udara dan cuaca

### 2. style.css

File `style.css` digunakan untuk mengatur tampilan dashboard agar lebih rapi, modern, responsif, dan mudah dibaca. Styling meliputi tampilan kartu, grafik, peta, tabel, informasi PM2.5, serta bagian AI.

### 3. script.js

File `script.js` berisi logika utama dashboard. File ini bertugas untuk:

- Mengambil data kualitas udara dari OpenAQ API.
- Mengambil data cuaca dari Open-Meteo API.
- Menampilkan data ke dalam kartu ringkasan.
- Membuat grafik dengan Chart.js.
- Menampilkan peta menggunakan Leaflet.
- Menampilkan data lokasi dalam tabel.
- Menghasilkan prediksi sederhana berbasis AI rule-based.
- Memberikan jawaban AI berdasarkan pilihan pengguna.

## Alur Kerja Sistem

1. Pengguna membuka dashboard melalui browser.
2. Halaman `index.html` memuat tampilan dashboard.
3. File `script.js` mengambil data kualitas udara dari OpenAQ API.
4. File `script.js` juga mengambil data cuaca dari Open-Meteo API.
5. Data PM2.5 diproses untuk menentukan rata-rata dan status kualitas udara.
6. Data ditampilkan dalam bentuk kartu, grafik, tabel, dan peta.
7. Sistem membuat prediksi AI sederhana untuk kondisi PM2.5, suhu, dan kelembaban besok.
8. Pengguna dapat memilih pertanyaan AI:
   - Apakah aman bepergian ke Jakarta?
   - Apa yang harus saya lakukan?
9. AI memberikan jawaban berdasarkan nilai prediksi PM2.5.

## Kategori Kualitas Udara PM2.5

Dashboard ini menggunakan kategori sederhana berdasarkan nilai PM2.5:

| Nilai PM2.5 | Status |
|---|---|
| 0 - 15 | Baik |
| 16 - 35 | Sedang |
| 36 - 75 | Tidak Sehat |
| 76+ | Berbahaya |

## Fitur AI

Fitur AI pada dashboard ini menggunakan pendekatan rule-based atau berbasis aturan sederhana. AI membaca nilai rata-rata PM2.5, suhu, dan kelembaban, kemudian memperkirakan kondisi PM2.5 untuk keesokan hari.

Prediksi yang ditampilkan meliputi:

- Prediksi PM2.5 besok
- Prediksi suhu besok
- Prediksi kelembaban besok
- Grafik prediksi AI
- Saran perjalanan ke Jakarta
- Saran tindakan yang perlu dilakukan

Contoh saran AI:

- Jika udara baik, pengguna dapat beraktivitas dengan nyaman.
- Jika udara sedang, pengguna disarankan tetap berhati-hati.
- Jika udara tidak sehat, pengguna disarankan memakai masker.
- Jika udara berbahaya, pengguna disarankan menunda aktivitas luar ruangan.

## Sumber Data

Dashboard ini menggunakan dua sumber data utama:

1. OpenAQ API  
   Digunakan untuk mengambil data kualitas udara PM2.5.

2. Open-Meteo API  
   Digunakan untuk mengambil data suhu dan kelembaban Jakarta.

## Catatan Pengembangan

Apabila data dari API tidak tersedia, dashboard tetap menampilkan data fallback beberapa lokasi di Jakarta agar tampilan tetap berjalan. Data fallback ini digunakan sebagai cadangan agar dashboard tetap dapat digunakan saat API gagal merespons atau data tidak lengkap.

## Kesimpulan

Dashboard Monitoring Kualitas Udara Jakarta ini dapat membantu pengguna memahami kondisi udara Jakarta secara interaktif. Dengan visualisasi grafik, peta, tabel, dan fitur AI prediksi, dashboard ini tidak hanya menampilkan data kualitas udara, tetapi juga memberikan informasi dan saran yang mudah dipahami oleh pengguna.
