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

export function buatKarakter() {
  const karakter = new THREE.Group();
  karakter.name = "Karakter";

  karakter.add(
    bagian({ nama: "Badan", ukuran: [1.5, 1.8, 0.8], posisi: [0, 2.15, 0], warna: 0x2477d8 }),
    bagian({ nama: "Kepala", ukuran: [1.15, 1.15, 1.05], posisi: [0, 3.65, 0], warna: 0xf2c48d }),
    bagian({ nama: "TanganKiri", ukuran: [0.55, 1.65, 0.55], posisi: [-1.05, 2.15, 0], warna: 0xf2c48d }),
    bagian({ nama: "TanganKanan", ukuran: [0.55, 1.65, 0.55], posisi: [1.05, 2.15, 0], warna: 0xf2c48d }),
    bagian({ nama: "KakiKiri", ukuran: [0.62, 1.25, 0.62], posisi: [-0.38, 0.63, 0], warna: 0x273f8f }),
    bagian({ nama: "KakiKanan", ukuran: [0.62, 1.25, 0.62], posisi: [0.38, 0.63, 0], warna: 0x273f8f }),
    bagian({ nama: "Topi", ukuran: [1.35, 0.28, 1.25], posisi: [0, 4.32, 0], warna: 0xffcf3f })
  );

  karakter.position.set(-6, 0.35, 1.5);
  return karakter;
}
