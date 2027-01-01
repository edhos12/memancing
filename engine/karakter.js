import * as THREE from "three";
import { buatTopi } from "../assets/aksesoris/topi.js";

// Karakter chibi kotak: kepala kubus besar, badan/tangan/kaki balok pendek.
// Baju dan celana dilipat dari gambar template gaya Roblox (assets/baju,
// assets/celana), jadi ganti skin cukup ganti file gambarnya.

const LEBAR_TEMPLATE = 585;
const TINGGI_TEMPLATE = 559;

function bahanTemplate(berkas, daerah) {
  const tekstur = new THREE.TextureLoader().load(new URL(berkas, import.meta.url).href);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  tekstur.magFilter = THREE.NearestFilter;
  const [x, y, w, h] = daerah;
  tekstur.repeat.set(w / LEBAR_TEMPLATE, h / TINGGI_TEMPLATE);
  tekstur.offset.set(x / LEBAR_TEMPLATE, 1 - (y + h) / TINGGI_TEMPLATE);
  return new THREE.MeshStandardMaterial({ map: tekstur, roughness: 0.75 });
}

// Daerah template: [x, y, lebar, tinggi] mengikuti susunan template Roblox.
const DAERAH = {
  torso: {
    kanan: [167, 72, 64, 128], kiri: [359, 72, 64, 128],
    atas: [231, 8, 128, 64], bawah: [231, 200, 128, 64],
    depan: [231, 72, 128, 128], belakang: [423, 72, 128, 128]
  },
  tanganKanan: {
    kanan: [136, 361, 64, 128], kiri: [8, 361, 64, 128],
    atas: [200, 297, 64, 64], bawah: [200, 489, 64, 64],
    depan: [200, 361, 64, 128], belakang: [72, 361, 64, 128]
  },
  tanganKiri: {
    kanan: [520, 361, 64, 128], kiri: [392, 361, 64, 128],
    atas: [328, 297, 64, 64], bawah: [328, 489, 64, 64],
    depan: [328, 361, 64, 128], belakang: [456, 361, 64, 128]
  },
  kakiKanan: {
    kanan: [136, 361, 64, 128], kiri: [8, 361, 64, 128],
    atas: [200, 297, 64, 64], bawah: [200, 489, 64, 64],
    depan: [200, 361, 64, 128], belakang: [72, 361, 64, 128]
  },
  kakiKiri: {
    kanan: [520, 361, 64, 128], kiri: [392, 361, 64, 128],
    atas: [328, 297, 64, 64], bawah: [328, 489, 64, 64],
    depan: [328, 361, 64, 128], belakang: [456, 361, 64, 128]
  }
};

function balokTemplate({ nama, ukuran, posisi, berkas, daerah }) {
  // Urutan sisi BoxGeometry: +x, -x, +y, -y, +z, -z.
  const bahan = [
    bahanTemplate(berkas, daerah.kanan),
    bahanTemplate(berkas, daerah.kiri),
    bahanTemplate(berkas, daerah.atas),
    bahanTemplate(berkas, daerah.bawah),
    bahanTemplate(berkas, daerah.depan),
    bahanTemplate(berkas, daerah.belakang)
  ];
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...ukuran), bahan);
  mesh.name = nama;
  mesh.position.set(...posisi);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function bagian({ nama, ukuran, posisi, warna }) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(...ukuran),
    new THREE.MeshStandardMaterial({ color: warna, roughness: 0.75 })
  );
  mesh.name = nama;
  mesh.position.set(...posisi);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function anggota({ nama, ukuran, posisiSendi, berkas, daerah, warna }) {
  const sendi = new THREE.Group();
  sendi.name = `Sendi${nama}`;
  sendi.position.set(...posisiSendi);
  sendi.add(warna !== undefined
    ? bagian({ nama, ukuran, posisi: [0, -ukuran[1] / 2, 0], warna })
    : balokTemplate({ nama, ukuran, posisi: [0, -ukuran[1] / 2, 0], berkas, daerah }));
  return sendi;
}

function buatLabelNama() {
  const kanvas = document.createElement("canvas");
  kanvas.width = 512; kanvas.height = 160;
  const k = kanvas.getContext("2d");
  k.textAlign = "center";
  k.font = "900 64px Arial, sans-serif";
  k.lineWidth = 12; k.strokeStyle = "rgba(10,20,30,.85)";
  k.strokeText("Abara", 256, 62); k.fillStyle = "#fff"; k.fillText("Abara", 256, 62);
  k.font = "900 44px Arial, sans-serif";
  k.strokeText("Lvl: 1", 256, 124); k.fillStyle = "#ffd60a"; k.fillText("Lvl: 1", 256, 124);
  const label = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(kanvas), transparent: true, depthTest: false
  }));
  label.scale.set(2.6, 0.81, 1);
  label.position.y = 3.35;
  label.renderOrder = 15;
  return label;
}

export function buatKarakter() {
  const karakter = new THREE.Group();
  karakter.name = "Karakter";
  const berkasBaju = "../assets/baju/kaos-nelayan.png";
  const berkasCelana = "../assets/celana/celana-nelayan.png";

  const tanganKiri = anggota({
    nama: "TanganKiri", ukuran: [0.52, 1.15, 0.52],
    posisiSendi: [1.08, 1.18, 0], warna: 0xf7f7f2
  });
  const tanganKanan = anggota({
    nama: "TanganKanan", ukuran: [0.52, 1.15, 0.52],
    posisiSendi: [-1.08, 1.18, 0], warna: 0xf7f7f2
  });
  const kakiKiri = anggota({
    nama: "KakiKiri", ukuran: [0.6, 1.05, 0.6],
    posisiSendi: [-0.42, 1.05, 0], warna: 0xbcd7ea
  });
  const kakiKanan = anggota({
    nama: "KakiKanan", ukuran: [0.6, 1.05, 0.6],
    posisiSendi: [0.42, 1.05, 0], warna: 0xbcd7ea
  });

  const tubuh = new THREE.Group();
  tubuh.name = "Tubuh";
  tubuh.position.y = 1.05;
  tubuh.add(
    bagian({ nama: "Badan", ukuran: [1.65, 1.35, 0.88], posisi: [0, 0.68, 0], warna: 0xf7f7f2 }),
    tanganKiri,
    tanganKanan
  );

  const kepala = new THREE.Group();
  kepala.name = "KepalaGrup";
  kepala.position.y = 1.38;
  kepala.add(
    bagian({ nama: "Kepala", ukuran: [1.6, 1.45, 1.45], posisi: [0, 0.72, 0], warna: 0xf2c48d }),
    bagian({ nama: "Rambut", ukuran: [1.66, 0.42, 1.51], posisi: [0, 1.32, -0.04], warna: 0x14161c }),
    bagian({ nama: "RambutDepan", ukuran: [1.66, 0.3, 0.18], posisi: [0, 1.18, 0.72], warna: 0x14161c }),
    bagian({ nama: "MataKiri", ukuran: [0.24, 0.34, 0.06], posisi: [-0.38, 0.78, 0.74], warna: 0x14202b }),
    bagian({ nama: "MataKanan", ukuran: [0.24, 0.34, 0.06], posisi: [0.38, 0.78, 0.74], warna: 0x14202b }),
    bagian({ nama: "KilauKiri", ukuran: [0.09, 0.12, 0.03], posisi: [-0.44, 0.88, 0.78], warna: 0xffffff }),
    bagian({ nama: "KilauKanan", ukuran: [0.09, 0.12, 0.03], posisi: [0.32, 0.88, 0.78], warna: 0xffffff }),
    bagian({ nama: "Senyum", ukuran: [0.4, 0.09, 0.05], posisi: [0, 0.42, 0.74], warna: 0x8a4b2a }),
    bagian({ nama: "PipiKiri", ukuran: [0.3, 0.16, 0.04], posisi: [-0.62, 0.55, 0.74], warna: 0xffa8a8 }),
    bagian({ nama: "PipiKanan", ukuran: [0.3, 0.16, 0.04], posisi: [0.62, 0.55, 0.74], warna: 0xffa8a8 }),
    bagian({ nama: "KacamataKiri", ukuran: [0.52, 0.44, 0.05], posisi: [-0.38, 0.78, 0.76], warna: 0x10131a }),
    bagian({ nama: "KacamataKanan", ukuran: [0.52, 0.44, 0.05], posisi: [0.38, 0.78, 0.76], warna: 0x10131a }),
    bagian({ nama: "LensaKiri", ukuran: [0.4, 0.32, 0.03], posisi: [-0.38, 0.78, 0.79], warna: 0xdff4ff }),
    bagian({ nama: "LensaKanan", ukuran: [0.4, 0.32, 0.03], posisi: [0.38, 0.78, 0.79], warna: 0xdff4ff }),
    bagian({ nama: "JembatanKacamata", ukuran: [0.26, 0.07, 0.05], posisi: [0, 0.86, 0.77], warna: 0x10131a })
  );
  tubuh.add(kepala);

  karakter.add(tubuh, kakiKiri, kakiKanan, buatLabelNama());
  // Bola api melayang mengelilingi badan, seperti aura di screenshot CEO.
  const bolaApi = [];
  for (let i = 0; i < 5; i++) {
    const bola = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 14, 10),
      new THREE.MeshStandardMaterial({ color: 0xff6a00, emissive: 0xff4400, emissiveIntensity: 1.6, roughness: 0.4 })
    );
    const inti = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0x2b0a00 })
    );
    inti.position.z = 0.14;
    bola.add(inti);
    karakter.add(bola);
    bolaApi.push(bola);
  }
  karakter.userData.bolaApi = bolaApi;
  karakter.userData.tubuh = tubuh;
  karakter.userData.kepala = kepala;
  karakter.userData.anggota = { tanganKiri, tanganKanan, kakiKiri, kakiKanan };
  karakter.position.set(-6, 0.35, 1.5);
  return karakter;
}
