import * as THREE from "three";
import { buatTopi } from "../assets/aksesoris/topi.js";

// Karakter R6 ala Roblox: 6 bagian, proporsi stud Roblox diperkecil 0,75x
// supaya tinggi total tetap sama di dunia kita. Torso 2x2x1, tangan dan kaki
// 1x2x1, kepala 1,2 kubus (dalam stud), dikali 0,75.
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
  label.position.y = 4.55;
  label.renderOrder = 15;
  return label;
}

export function buatKarakter() {
  const karakter = new THREE.Group();
  karakter.name = "Karakter";
  const berkasBaju = "../assets/baju/kaos-nelayan.png";
  const berkasCelana = "../assets/celana/celana-nelayan.png";

  const tanganKiri = anggota({
    nama: "TanganKiri", ukuran: [0.75, 1.5, 0.75],
    posisiSendi: [1.13, 1.5, 0], berkas: berkasBaju, daerah: DAERAH.tanganKiri
  });
  const tanganKanan = anggota({
    nama: "TanganKanan", ukuran: [0.75, 1.5, 0.75],
    posisiSendi: [-1.13, 1.5, 0], berkas: berkasBaju, daerah: DAERAH.tanganKanan
  });
  const kakiKiri = anggota({
    nama: "KakiKiri", ukuran: [0.75, 1.5, 0.75],
    posisiSendi: [-0.38, 1.5, 0], berkas: berkasCelana, daerah: DAERAH.kakiKiri
  });
  const kakiKanan = anggota({
    nama: "KakiKanan", ukuran: [0.75, 1.5, 0.75],
    posisiSendi: [0.38, 1.5, 0], berkas: berkasCelana, daerah: DAERAH.kakiKanan
  });

  const tubuh = new THREE.Group();
  tubuh.name = "Tubuh";
  tubuh.position.y = 1.5;
  tubuh.add(
    balokTemplate({ nama: "Badan", ukuran: [1.5, 1.5, 0.75], posisi: [0, 0.75, 0], berkas: berkasBaju, daerah: DAERAH.torso }),
    tanganKiri,
    tanganKanan
  );

  const kepala = new THREE.Group();
  kepala.name = "KepalaGrup";
  kepala.position.y = 1.5;
  kepala.add(
    bagian({ nama: "Kepala", ukuran: [0.9, 0.9, 0.9], posisi: [0, 0.45, 0], warna: 0xf2c48d }),
    bagian({ nama: "Rambut", ukuran: [0.96, 0.3, 0.96], posisi: [0, 0.82, -0.03], warna: 0x14161c }),
    bagian({ nama: "RambutDepan", ukuran: [0.96, 0.22, 0.12], posisi: [0, 0.72, 0.44], warna: 0x14161c }),
    bagian({ nama: "MataKiri", ukuran: [0.15, 0.22, 0.04], posisi: [-0.22, 0.48, 0.46], warna: 0x14202b }),
    bagian({ nama: "MataKanan", ukuran: [0.15, 0.22, 0.04], posisi: [0.22, 0.48, 0.46], warna: 0x14202b }),
    bagian({ nama: "KilauKiri", ukuran: [0.06, 0.08, 0.02], posisi: [-0.26, 0.55, 0.49], warna: 0xffffff }),
    bagian({ nama: "KilauKanan", ukuran: [0.06, 0.08, 0.02], posisi: [0.18, 0.55, 0.49], warna: 0xffffff }),
    bagian({ nama: "Senyum", ukuran: [0.26, 0.06, 0.03], posisi: [0, 0.24, 0.46], warna: 0x8a4b2a }),
    bagian({ nama: "PipiKiri", ukuran: [0.18, 0.1, 0.03], posisi: [-0.36, 0.33, 0.46], warna: 0xffa8a8 }),
    bagian({ nama: "PipiKanan", ukuran: [0.18, 0.1, 0.03], posisi: [0.36, 0.33, 0.46], warna: 0xffa8a8 }),
    bagian({ nama: "KacamataKiri", ukuran: [0.34, 0.3, 0.04], posisi: [-0.22, 0.48, 0.47], warna: 0x10131a }),
    bagian({ nama: "KacamataKanan", ukuran: [0.34, 0.3, 0.04], posisi: [0.22, 0.48, 0.47], warna: 0x10131a }),
    bagian({ nama: "LensaKiri", ukuran: [0.26, 0.22, 0.02], posisi: [-0.22, 0.48, 0.5], warna: 0xdff4ff }),
    bagian({ nama: "LensaKanan", ukuran: [0.26, 0.22, 0.02], posisi: [0.22, 0.48, 0.5], warna: 0xdff4ff }),
    bagian({ nama: "JembatanKacamata", ukuran: [0.16, 0.05, 0.04], posisi: [0, 0.54, 0.48], warna: 0x10131a })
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
