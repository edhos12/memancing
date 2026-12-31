import { buatDunia } from "./dunia.js";
import { buatKarakter } from "./karakter.js";
import { buatPembacaTombol } from "./tombol.js";

const tempat = document.querySelector("#game");
const status = document.querySelector("#status");
const { scene, camera, renderer } = buatDunia(tempat);
const karakter = buatKarakter();
const tombol = buatPembacaTombol();
const { tanganKiri, tanganKanan, kakiKiri, kakiKanan } = karakter.userData.anggota;

scene.add(karakter);

let waktuTerakhir = performance.now();
let faseLangkah = 0;
const kecepatan = 6;
const tinggiPulau = 0.35;
const tinggiDermaga = 0.73;

function bolehBerdiri(x, z) {
  const diPulau = x >= -11.5 && x <= 11.5 && z >= -6.5 && z <= 6.5;
  const diDermaga = x >= 9 && x <= 22.5 && z >= 1.2 && z <= 5.8;
  return diPulau || diDermaga;
}

function tinggiTanah(x, z) {
  const diDermaga = x > 12.5 && z >= 1.2 && z <= 5.8;
  return diDermaga ? tinggiDermaga : tinggiPulau;
}

function putarKeArah(arahX, arahZ, delta) {
  const target = Math.atan2(arahX, arahZ);
  let selisih = target - karakter.rotation.y;

  while (selisih > Math.PI) selisih -= Math.PI * 2;
  while (selisih < -Math.PI) selisih += Math.PI * 2;

  karakter.rotation.y += selisih * Math.min(1, delta * 14);
}

function namaArah(arahX, arahZ) {
  if (arahX > 0 && arahZ < 0) return "kanan-depan";
  if (arahX > 0 && arahZ > 0) return "kanan-belakang";
  if (arahX < 0 && arahZ < 0) return "kiri-depan";
  if (arahX < 0 && arahZ > 0) return "kiri-belakang";
  if (arahX > 0) return "kanan";
  if (arahX < 0) return "kiri";
  if (arahZ < 0) return "depan";
  return "belakang";
}

function putaran(waktuSekarang) {
  const delta = Math.min((waktuSekarang - waktuTerakhir) / 1000, 0.05);
  waktuTerakhir = waktuSekarang;

  let arahX = 0;
  let arahZ = 0;

  if (tombol.ditekan("KeyW")) arahZ -= 1;
  if (tombol.ditekan("KeyS")) arahZ += 1;
  if (tombol.ditekan("KeyA")) arahX -= 1;
  if (tombol.ditekan("KeyD")) arahX += 1;

  const sedangJalan = arahX !== 0 || arahZ !== 0;
  const tanah = tinggiTanah(karakter.position.x, karakter.position.z);

  if (sedangJalan) {
    // Jalan miring tidak boleh lebih cepat daripada jalan lurus.
    const panjang = Math.hypot(arahX, arahZ);
    arahX /= panjang;
    arahZ /= panjang;

    const langkahX = arahX * kecepatan * delta;
    const langkahZ = arahZ * kecepatan * delta;

    // Gerakkan X dan Z terpisah supaya karakter bisa menyusuri tepi pulau/dermaga.
    if (bolehBerdiri(karakter.position.x + langkahX, karakter.position.z)) {
      karakter.position.x += langkahX;
    }
    if (bolehBerdiri(karakter.position.x, karakter.position.z + langkahZ)) {
      karakter.position.z += langkahZ;
    }

    putarKeArah(arahX, arahZ, delta);

    faseLangkah += delta * 11;
    const ayunan = Math.sin(faseLangkah) * 0.75;
    kakiKiri.rotation.x = ayunan;
    kakiKanan.rotation.x = -ayunan;
    tanganKiri.rotation.x = -ayunan * 0.8;
    tanganKanan.rotation.x = ayunan * 0.8;

    karakter.position.y = tanah + Math.abs(Math.sin(faseLangkah)) * 0.09;

    status.textContent =
      `Karakter berjalan ke ${namaArah(arahX, arahZ)}. ` +
      `X = ${karakter.position.x.toFixed(1)}, Z = ${karakter.position.z.toFixed(1)}.`;
  } else {
    const kembali = Math.min(1, delta * 12);
    for (const anggota of [tanganKiri, tanganKanan, kakiKiri, kakiKanan]) {
      anggota.rotation.x += (0 - anggota.rotation.x) * kembali;
    }
    karakter.position.y += (tanah - karakter.position.y) * kembali;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(putaran);
}

requestAnimationFrame(putaran);
