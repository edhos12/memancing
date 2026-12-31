import { buatDunia } from "./dunia.js";
import { buatKarakter } from "./karakter.js";
import { buatPembacaTombol } from "./tombol.js";
import { buatKameraRoblox } from "./kamera.js";
import { buatAnalog } from "./analog.js";
import { buatSistemMemancing } from "../game/memancing.js";

const tempat = document.querySelector("#game");
const status = document.querySelector("#status");
const { scene, camera, renderer } = buatDunia(tempat);
const karakter = buatKarakter();
const tombol = buatPembacaTombol();
const kamera = buatKameraRoblox(camera, renderer.domElement);
const analog = buatAnalog(
  document.querySelector("#analog"),
  document.querySelector("#analog-tongkat")
);
const { tanganKiri, tanganKanan, kakiKiri, kakiKanan } = karakter.userData.anggota;

scene.add(karakter);
const sistemMemancing = buatSistemMemancing({
  scene,
  karakter,
  status,
  tombolAksi: document.querySelector("#tombol-aksi"),
  meter: document.querySelector("#meter-tenaga"),
  isiMeter: document.querySelector("#isi-meter"),
  kartuIkan: document.querySelector("#kartu-ikan"),
  tombolAuto: document.querySelector("#tombol-auto")
});

let waktuTerakhir = performance.now();
let faseLangkah = 0;
const kecepatan = 6;
const tinggiPulau = 0.35;
const tinggiDermaga = 0.73;

function bolehBerdiri(x, z) {
  const diPulau = x >= -15.5 && x <= 15.5 && z >= -9.5 && z <= 9.5;
  const diDermaga = x >= 12 && x <= 29.5 && z >= 1.7 && z <= 7.3;
  return diPulau || diDermaga;
}

function tinggiTanah(x, z) {
  const diDermaga = x > 16.5 && z >= 1.7 && z <= 7.3;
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

    const langkah = kecepatan * kekuatanMasukan * delta;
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

    karakter.position.y = tanah + Math.abs(Math.sin(faseLangkah)) * 0.09;

    status.textContent =
      `Karakter berjalan mengikuti arah kamera. ` +
      `X = ${karakter.position.x.toFixed(1)}, Z = ${karakter.position.z.toFixed(1)}.`;
  } else {
    const kembali = Math.min(1, delta * 12);
    for (const anggota of [tanganKiri, tanganKanan, kakiKiri, kakiKanan]) {
      anggota.rotation.x += (0 - anggota.rotation.x) * kembali;
    }
    karakter.position.y += (tanah - karakter.position.y) * kembali;
  }

  sistemMemancing.update(delta, waktuSekarang / 1000);
  kamera.ikuti(karakter, delta);
  renderer.render(scene, camera);
  requestAnimationFrame(putaran);
}

requestAnimationFrame(putaran);
