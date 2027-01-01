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

function anggota({ nama, ukuran, posisiSendi, berkas, daerah }) {
  const sendi = new THREE.Group();
  sendi.name = `Sendi${nama}`;
  sendi.position.set(...posisiSendi);
  sendi.add(balokTemplate({
    nama, ukuran, posisi: [0, -ukuran[1] / 2, 0], berkas, daerah
  }));
  return sendi;
}

export function buatKarakter() {
  const karakter = new THREE.Group();
  karakter.name = "Karakter";
  const berkasBaju = "../assets/baju/kaos-nelayan.png";
  const berkasCelana = "../assets/celana/celana-nelayan.png";

  const tanganKiri = anggota({
    nama: "TanganKiri", ukuran: [0.52, 1.15, 0.52],
    posisiSendi: [1.08, 1.18, 0], berkas: berkasBaju, daerah: DAERAH.tanganKiri
  });
  const tanganKanan = anggota({
    nama: "TanganKanan", ukuran: [0.52, 1.15, 0.52],
    posisiSendi: [-1.08, 1.18, 0], berkas: berkasBaju, daerah: DAERAH.tanganKanan
  });
  const kakiKiri = anggota({
    nama: "KakiKiri", ukuran: [0.6, 1.05, 0.6],
    posisiSendi: [-0.42, 1.05, 0], berkas: berkasCelana, daerah: DAERAH.kakiKiri
  });
  const kakiKanan = anggota({
    nama: "KakiKanan", ukuran: [0.6, 1.05, 0.6],
    posisiSendi: [0.42, 1.05, 0], berkas: berkasCelana, daerah: DAERAH.kakiKanan
  });

  const tubuh = new THREE.Group();
  tubuh.name = "Tubuh";
  tubuh.position.y = 1.05;
  tubuh.add(
    balokTemplate({
      nama: "Badan", ukuran: [1.65, 1.35, 0.88], posisi: [0, 0.68, 0],
      berkas: berkasBaju, daerah: DAERAH.torso
    }),
    tanganKiri,
    tanganKanan
  );

  const kepala = new THREE.Group();
  kepala.name = "KepalaGrup";
  kepala.position.y = 1.38;
  kepala.add(
    bagian({ nama: "Kepala", ukuran: [1.6, 1.45, 1.45], posisi: [0, 0.72, 0], warna: 0xf2c48d }),
    bagian({ nama: "Rambut", ukuran: [1.66, 0.42, 1.51], posisi: [0, 1.32, -0.04], warna: 0x5a3a22 }),
    bagian({ nama: "RambutDepan", ukuran: [1.66, 0.3, 0.18], posisi: [0, 1.18, 0.72], warna: 0x5a3a22 }),
    bagian({ nama: "MataKiri", ukuran: [0.24, 0.34, 0.06], posisi: [-0.38, 0.78, 0.74], warna: 0x14202b }),
    bagian({ nama: "MataKanan", ukuran: [0.24, 0.34, 0.06], posisi: [0.38, 0.78, 0.74], warna: 0x14202b }),
    bagian({ nama: "KilauKiri", ukuran: [0.09, 0.12, 0.03], posisi: [-0.44, 0.88, 0.78], warna: 0xffffff }),
    bagian({ nama: "KilauKanan", ukuran: [0.09, 0.12, 0.03], posisi: [0.32, 0.88, 0.78], warna: 0xffffff }),
    bagian({ nama: "Senyum", ukuran: [0.4, 0.09, 0.05], posisi: [0, 0.42, 0.74], warna: 0x8a4b2a }),
    bagian({ nama: "PipiKiri", ukuran: [0.3, 0.16, 0.04], posisi: [-0.62, 0.55, 0.74], warna: 0xffa8a8 }),
    bagian({ nama: "PipiKanan", ukuran: [0.3, 0.16, 0.04], posisi: [0.62, 0.55, 0.74], warna: 0xffa8a8 })
  );
  const topi = buatTopi();
  topi.position.y = 1.52;
  kepala.add(topi);
  tubuh.add(kepala);

  karakter.add(tubuh, kakiKiri, kakiKanan);
  karakter.userData.tubuh = tubuh;
  karakter.userData.kepala = kepala;
  karakter.userData.anggota = { tanganKiri, tanganKanan, kakiKiri, kakiKanan };
  karakter.position.set(-6, 0.35, 1.5);
  return karakter;
}
