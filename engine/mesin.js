import { buatDunia } from "./dunia.js";
import { buatKarakter } from "./karakter.js";
import { buatPembacaTombol } from "./tombol.js";
import { buatKameraRoblox } from "./kamera.js";
import { buatAnalog } from "./analog.js";
import { buatSistemMemancing } from "../game/memancing.js";
import { buatSistemTas } from "../game/tas.js";

const tempat = document.querySelector("#game");
const status = document.querySelector("#status");
const { scene, camera, renderer, updateDunia, render } = buatDunia(tempat);
const karakter = buatKarakter();
const tombol = buatPembacaTombol();
const kamera = buatKameraRoblox(camera, renderer.domElement);
const analog = buatAnalog(
  document.querySelector("#analog"),
  document.querySelector("#analog-tongkat")
);
const { tanganKiri, tanganKanan, kakiKiri, kakiKanan } = karakter.userData.anggota;

karakter.position.set(0, 0.35, 8);
scene.add(karakter);
const sistemTas = buatSistemTas({ status });
const sistemMemancing = buatSistemMemancing({
  scene,
  karakter,
  status,
  tombolAksi: document.querySelector("#tombol-aksi"),
  meter: document.querySelector("#meter-tenaga"),
  isiMeter: document.querySelector("#isi-meter"),
  kartuIkan: document.querySelector("#kartu-ikan"),
  tombolAuto: document.querySelector("#tombol-auto"),
  tas: sistemTas
});

let waktuTerakhir = performance.now();
let faseLangkah = 0;
const kecepatan = 6;
let lariCepat = false;
let lompatY = 0;
let kecepatanLompat = 0;
document.querySelector("#tombol-lari")?.addEventListener("click", (e) => {
  lariCepat = !lariCepat;
  e.currentTarget.style.background = lariCepat ? "rgba(55,224,139,.55)" : "";
});
document.querySelector("#tombol-lompat")?.addEventListener("click", () => {
  if (lompatY === 0) kecepatanLompat = 7.5;
});
const tinggiPulau = 0.35;
const tinggiDermaga = 0.73;

const POHON = [
  [-27, -13], [-27, 3], [-24, 13], [-12, -14], [-8, 12], [0, -14], [4, 13],
  [11, -12], [16, 13], [22, -13], [25, 13], [-2, -7], [9, 8], [19, -5],
  [-42, -20], [-38, 18], [-30, -24], [32, -22], [40, 16], [36, -8],
  [-44, 2], [14, 24], [-16, 24]
];

function bolehBerdiri(x, z) {
  const diPulau = x >= -47.5 && x <= 47.5 && z >= -27.5 && z <= 27.5;
  const diDermaga = x >= 45 && x <= 81.5 && z >= 2.4 && z <= 9.6;
  if (!diPulau && !diDermaga) return false;
  const diRumah = x >= -23.4 && x <= -14.6 && z >= -11.4 && z <= -4.2;
  if (diRumah) return false;
  return !POHON.some(([px, pz]) => Math.hypot(x - px, z - pz) < 1.05);
}

function tinggiTanah(x, z) {
  const diDermaga = x > 48.5 && z >= 2.4 && z <= 9.6;
  return diDermaga ? tinggiDermaga : tinggiPulau;
}

function putarKeArah(arahX, arahZ, delta) {
  const target = Math.atan2(arahX, arahZ);
  let selisih = target - karakter.rotation.y;

  while (selisih > Math.PI) selisih -= Math.PI * 2;
  while (selisih < -Math.PI) selisih += Math.PI * 2;

  karakter.rotation.y += selisih * Math.min(1, delta * 14);
}

function putaran(waktuSekarang) {
  const delta = Math.min((waktuSekarang - waktuTerakhir) / 1000, 0.05);
  waktuTerakhir = waktuSekarang;

  // Masukan layar: x = kanan/kiri, y = bawah/atas.
  let masukanX = 0;
  let masukanY = 0;

  if (tombol.ditekan("KeyW")) masukanY -= 1;
  if (tombol.ditekan("KeyS")) masukanY += 1;
  if (tombol.ditekan("KeyA")) masukanX -= 1;
  if (tombol.ditekan("KeyD")) masukanX += 1;

  const nilaiAnalog = analog.nilai();
  masukanX += nilaiAnalog.x;
  masukanY += nilaiAnalog.y;

  const kekuatanMasukan = Math.min(1, Math.hypot(masukanX, masukanY));
  const sedangJalan = !sistemMemancing.sedangMemancing() && kekuatanMasukan > 0.01;
  const tanah = tinggiTanah(karakter.position.x, karakter.position.z);

  if (sedangJalan) {
    const panjang = Math.hypot(masukanX, masukanY);
    masukanX /= panjang;
    masukanY /= panjang;

    // Arah jalan mengikuti kamera seperti Roblox:
    // analog/W ke atas berarti menjauhi kamera, D/analog kanan berarti kanan layar.
    const { depan, kanan } = kamera.arah();
    const arahX = kanan.x * masukanX - depan.x * masukanY;
    const arahZ = kanan.z * masukanX - depan.z * masukanY;

    const langkah = kecepatan * (lariCepat ? 1.8 : 1) * kekuatanMasukan * delta;
    const langkahX = arahX * langkah;
    const langkahZ = arahZ * langkah;

    if (bolehBerdiri(karakter.position.x + langkahX, karakter.position.z)) {
      karakter.position.x += langkahX;
    }
    if (bolehBerdiri(karakter.position.x, karakter.position.z + langkahZ)) {
      karakter.position.z += langkahZ;
    }

    putarKeArah(arahX, arahZ, delta);

    faseLangkah += delta * 11 * Math.max(0.45, kekuatanMasukan);
    const ayunan = Math.sin(faseLangkah) * 0.75;
    kakiKiri.rotation.x = ayunan;
    kakiKanan.rotation.x = -ayunan;
    tanganKiri.rotation.x = -ayunan * 0.8;
    tanganKanan.rotation.x = ayunan * 0.8;
    tanganKiri.rotation.z *= -0.82;
    tanganKanan.rotation.z *= -0.82;
    karakter.userData.tubuh.rotation.z *= 0.82;
    karakter.userData.kepala.rotation.z *= 0.82;

    karakter.position.y = tanah + Math.abs(Math.sin(faseLangkah)) * 0.09;

    status.textContent =
      `Karakter berjalan mengikuti arah kamera. ` +
      `X = ${karakter.position.x.toFixed(1)}, Z = ${karakter.position.z.toFixed(1)}.`;
  } else {
    const kembali = Math.min(1, delta * 12);
    for (const anggota of [kakiKiri, kakiKanan]) {
      anggota.rotation.x += (0 - anggota.rotation.x) * kembali;
    }
    // Idle meniru GIF referensi: tangan terbuka ke samping, badan dan kepala
    // bergoyang pelan berlawanan arah, bukan berdiri lurus seperti patung.
    const waktu = waktuSekarang / 1000;
    const napas = Math.sin(waktu * 2.1);
    const goyang = Math.sin(waktu * 1.55);
    tanganKiri.rotation.x += ((napas * 0.14) - tanganKiri.rotation.x) * kembali;
    tanganKiri.rotation.z += ((0.38 - goyang * 0.1) - tanganKiri.rotation.z) * kembali;
    if (!sistemMemancing.sedangMemancing()) {
      tanganKanan.rotation.x += ((-napas * 0.14) - tanganKanan.rotation.x) * kembali;
      tanganKanan.rotation.z += ((-0.38 + goyang * 0.1) - tanganKanan.rotation.z) * kembali;
      karakter.userData.tubuh.rotation.z = goyang * -0.045;
      karakter.userData.kepala.rotation.z = -goyang * 0.09;
      karakter.userData.kepala.rotation.y = Math.sin(waktu * 0.8) * 0.16;
    }
    karakter.scale.y = 1 + napas * 0.008;
    karakter.position.y += ((tanah + Math.abs(napas) * 0.045) - karakter.position.y) * kembali;
  }

  if (kecepatanLompat !== 0 || lompatY > 0) {
    lompatY = Math.max(0, lompatY + kecepatanLompat * delta);
    kecepatanLompat -= 22 * delta;
    if (lompatY === 0) kecepatanLompat = 0;
    karakter.position.y = tinggiTanah(karakter.position.x, karakter.position.z) + lompatY;
  }
  const waktuDetik = waktuSekarang / 1000;
  (karakter.userData.bolaApi || []).forEach((bola, i) => {
    const sudut = waktuDetik * 1.7 + (i / 5) * Math.PI * 2;
    bola.position.set(Math.cos(sudut) * 1.55, 1.15 + Math.sin(waktuDetik * 2.6 + i * 1.3) * 0.75, Math.sin(sudut) * 1.55);
  });
  updateDunia(delta, waktuDetik);
  sistemMemancing.update(delta, waktuDetik);
  kamera.ikuti(karakter, delta);
  render();
  requestAnimationFrame(putaran);
}

requestAnimationFrame(putaran);
