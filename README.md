# Memancing

Wadah mesin game 3D browser yang dibangun bertahap seperti mesin tiruan Roblox.

Judul game: **Memancing**. Arah contohnya adalah game memancing ala Fish It, tetapi dunia, karakter, dan sistemnya dibuat sendiri.

## Cara membuka

Buka GitHub Pages repository ini. Setiap update cukup refresh link yang sama.

## Struktur

```text
memancing/
├── index.html          Pintu masuk halaman
├── css/
│   └── style.css       Tampilan layar dan panel
├── engine/
│   ├── dunia.js        Langit, air, pulau, dermaga, cahaya, kamera
│   ├── karakter.js     Karakter kotak sebagai satu Model
│   ├── tombol.js       Membaca tombol keyboard
│   └── mesin.js        Menggabungkan dunia, karakter, tombol, dan gerakan
├── game/
│   └── README.md       Catatan sistem game yang akan dibangun
└── assets/
    └── README.md       Tempat aset berikutnya
```

## Tahap mesin

1. Dunia 3D, lantai, dan balok
2. Karakter dari beberapa Part
3. Model karakter
4. Memutar dan menggerakkan karakter dengan kode
5. Mengendalikan karakter dengan tombol D
6. WASD lengkap
7. Kamera mengikuti karakter
8. Gravitasi dan lompat
9. Tabrakan dengan benda
10. Animasi berjalan
11. Memegang joran
12. Melempar kail dan pelampung
13. Ikan menyambar dan ditarik
14. Tas, jual ikan, koin, dan upgrade joran

## Versi wadah pertama

Versi pertama hanya membuktikan wadahnya hidup: pulau kecil, air, dermaga, karakter kotak, dan karakter bergerak ke kanan saat tombol **D** ditahan.
