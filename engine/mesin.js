import { buatDunia } from "./dunia.js";
import { buatKarakter } from "./karakter.js";
import { buatPembacaTombol } from "./tombol.js";

const tempat = document.querySelector("#game");
const status = document.querySelector("#status");
const { scene, camera, renderer } = buatDunia(tempat);
const karakter = buatKarakter();
const tombol = buatPembacaTombol();

scene.add(karakter);

let waktuTerakhir = performance.now();
const kecepatan = 6;

function putaran(waktuSekarang) {
  const delta = Math.min((waktuSekarang - waktuTerakhir) / 1000, 0.05);
  waktuTerakhir = waktuSekarang;

  if (tombol.ditekan("KeyD")) {
    karakter.position.x = Math.min(9, karakter.position.x + kecepatan * delta);
    status.textContent = `Berhasil! Tombol D menggerakkan karakter. X = ${karakter.position.x.toFixed(1)}.`;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(putaran);
}

requestAnimationFrame(putaran);
