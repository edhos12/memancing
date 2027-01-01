import * as THREE from "three";

// Aset jaket terpisah dari kaos: rompi nelayan yang bisa dilepas-pasang.
// Belum dipakai secara bawaan; nanti dijual/dipilih lewat Shop.
export function buatJaket() {
  const jaket = new THREE.Group();
  jaket.name = "JaketNelayan";
  const bahan = new THREE.MeshStandardMaterial({ color: 0x2477d8, roughness: 0.75 });
  const bahanOranye = new THREE.MeshStandardMaterial({ color: 0xff8c42, roughness: 0.75 });
  function balok(ukuran, posisi, mat) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...ukuran), mat);
    mesh.position.set(...posisi);
    mesh.castShadow = true;
    jaket.add(mesh);
    return mesh;
  }
  balok([0.62, 1.42, 0.14], [-0.52, 0.72, 0.5], bahan);   // panel depan kiri
  balok([0.62, 1.42, 0.14], [0.52, 0.72, 0.5], bahan);    // panel depan kanan
  balok([1.7, 1.42, 0.14], [0, 0.72, -0.5], bahan);       // punggung
  balok([0.4, 0.42, 0.1], [-0.52, 0.42, 0.6], bahanOranye); // kantong
  balok([0.4, 0.42, 0.1], [0.52, 0.42, 0.6], bahanOranye);
  return jaket;
}
