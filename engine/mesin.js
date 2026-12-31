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
const tinggiDasar = karakter.position.y;

function putaran(waktuSekarang) {
  const delta = Math.min((waktuSekarang - waktuTerakhir) / 1000, 0.05);
  waktuTerakhir = waktuSekarang;

  const sedangJalan = tombol.ditekan("KeyD") && karakter.position.x < 9;

  if (sedangJalan) {
    karakter.position.x = Math.min(9, karakter.position.x + kecepatan * delta);

    // Badan menghadap arah jalan, bukan menghadap kamera sambil bergeser.
    karakter.rotation.y = Math.PI / 2;

    // Ayunan langkah: kaki dan tangan berlawanan seperti orang berjalan.
    faseLangkah += delta * 11;
    const ayunan = Math.sin(faseLangkah) * 0.75;
    kakiKiri.rotation.x = ayunan;
    kakiKanan.rotation.x = -ayunan;
    tanganKiri.rotation.x = -ayunan * 0.8;
    tanganKanan.rotation.x = ayunan * 0.8;

    // Badan naik-turun sedikit mengikuti langkah.
    karakter.position.y = tinggiDasar + Math.abs(Math.sin(faseLangkah)) * 0.09;

    status.textContent = `Karakter berjalan ke kanan. X = ${karakter.position.x.toFixed(1)}.`;
  } else {
    // Saat tombol dilepas, tangan dan kaki kembali lurus pelan-pelan.
    const kembali = Math.min(1, delta * 12);
    for (const anggota of [tanganKiri, tanganKanan, kakiKiri, kakiKanan]) {
      anggota.rotation.x += (0 - anggota.rotation.x) * kembali;
    }
    karakter.position.y += (tinggiDasar - karakter.position.y) * kembali;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(putaran);
}

requestAnimationFrame(putaran);
