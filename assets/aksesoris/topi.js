import * as THREE from "three";

// Aset aksesoris terpisah: topi nelayan kuning lebar.
export function buatTopi() {
  const topi = new THREE.Group();
  topi.name = "TopiNelayan";
  const bahan = new THREE.MeshStandardMaterial({ color: 0xffcf3f, roughness: 0.7 });
  const bahanGelap = new THREE.MeshStandardMaterial({ color: 0xf5a623, roughness: 0.7 });
  const pinggiran = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.14, 24), bahan);
  pinggiran.position.y = 0;
  const mahkota = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.85, 0.62, 24), bahan);
  mahkota.position.y = 0.36;
  const pita = new THREE.Mesh(new THREE.CylinderGeometry(0.87, 0.9, 0.16, 24), bahanGelap);
  pita.position.y = 0.1;
  for (const benda of [pinggiran, mahkota, pita]) {
    benda.castShadow = true;
    topi.add(benda);
  }
  return topi;
}
