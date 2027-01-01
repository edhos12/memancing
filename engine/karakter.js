import * as THREE from "three";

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

function anggota({ nama, ukuran, posisiSendi, warna }) {
  // Sendi adalah titik putar di bahu atau pinggul.
  // Balok tangan/kaki digantung di bawah sendi, jadi ayunannya seperti jalan.
  const sendi = new THREE.Group();
  sendi.name = `Sendi${nama}`;
  sendi.position.set(...posisiSendi);

  const balok = bagian({
    nama,
    ukuran,
    posisi: [0, -ukuran[1] / 2, 0],
    warna
  });

  sendi.add(balok);
  return sendi;
}

export function buatKarakter() {
  const karakter = new THREE.Group();
  karakter.name = "Karakter";

  const tanganKiri = anggota({
    nama: "TanganKiri",
    ukuran: [0.55, 1.65, 0.55],
    posisiSendi: [-1.05, 1.7, 0],
    warna: 0xf2c48d
  });
  const tanganKanan = anggota({
    nama: "TanganKanan",
    ukuran: [0.55, 1.65, 0.55],
    posisiSendi: [1.05, 1.7, 0],
    warna: 0xf2c48d
  });
  const kakiKiri = anggota({
    nama: "KakiKiri",
    ukuran: [0.62, 1.25, 0.62],
    posisiSendi: [-0.38, 1.25, 0],
    warna: 0x273f8f
  });
  const kakiKanan = anggota({
    nama: "KakiKanan",
    ukuran: [0.62, 1.25, 0.62],
    posisiSendi: [0.38, 1.25, 0],
    warna: 0x273f8f
  });

  // Lengan baju dan sepatu mengikuti ayunan tangan/kaki.
  for (const tangan of [tanganKiri, tanganKanan]) {
    tangan.add(bagian({ nama: "LenganBaju", ukuran: [0.62, 0.55, 0.62], posisi: [0, -0.28, 0], warna: 0x2477d8 }));
  }
  for (const kaki of [kakiKiri, kakiKanan]) {
    kaki.add(bagian({ nama: "Sepatu", ukuran: [0.68, 0.28, 0.95], posisi: [0, -1.18, 0.14], warna: 0xffffff }));
  }

  const tubuh = new THREE.Group();
  tubuh.name = "Tubuh";
  tubuh.position.y = 1.25;
  tubuh.add(
    bagian({ nama: "Badan", ukuran: [1.5, 1.8, 0.8], posisi: [0, 0.9, 0], warna: 0x2477d8 }),
    bagian({ nama: "Rompi", ukuran: [1.56, 0.55, 0.86], posisi: [0, 1.3, 0], warna: 0xff8c42 }),
    tanganKiri,
    tanganKanan
  );
  const kepala = new THREE.Group();
  kepala.name = "KepalaGrup";
  kepala.position.y = 1.85;
  kepala.add(
    bagian({ nama: "Kepala", ukuran: [1.15, 1.15, 1.05], posisi: [0, 0.55, 0], warna: 0xf2c48d }),
    bagian({ nama: "MataKiri", ukuran: [0.13, 0.2, 0.05], posisi: [-0.27, 0.68, 0.55], warna: 0x14202b }),
    bagian({ nama: "MataKanan", ukuran: [0.13, 0.2, 0.05], posisi: [0.27, 0.68, 0.55], warna: 0x14202b }),
    bagian({ nama: "Senyum", ukuran: [0.42, 0.08, 0.05], posisi: [0, 0.32, 0.55], warna: 0x8a4b2a }),
    bagian({ nama: "PipiKiri", ukuran: [0.2, 0.12, 0.04], posisi: [-0.45, 0.4, 0.55], warna: 0xffa8a8 }),
    bagian({ nama: "PipiKanan", ukuran: [0.2, 0.12, 0.04], posisi: [0.45, 0.4, 0.55], warna: 0xffa8a8 }),
    bagian({ nama: "PinggiranTopi", ukuran: [1.55, 0.16, 1.45], posisi: [0, 1.18, 0], warna: 0xffcf3f }),
    bagian({ nama: "Topi", ukuran: [1.05, 0.5, 0.95], posisi: [0, 1.45, 0], warna: 0xffb52e })
  );
  tubuh.add(kepala);
  karakter.add(tubuh, kakiKiri, kakiKanan);
  karakter.userData.tubuh = tubuh;
  karakter.userData.kepala = kepala;

  karakter.userData.anggota = { tanganKiri, tanganKanan, kakiKiri, kakiKanan };
  karakter.position.set(-6, 0.35, 1.5);
  return karakter;
}
