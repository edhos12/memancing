import * as THREE from "three";

// Skin rod: Pedang Void Ungu. Dipegang di tangan kanan menggantikan joran.
// Halo di ujung pedang muncul saat melempar umpan.
export function buatPedangVoid() {
  const pedang = new THREE.Group();
  pedang.name = "PedangVoid";

  const bahanGelap = new THREE.MeshStandardMaterial({ color: 0x241133, roughness: 0.45, metalness: 0.35 });
  const bahanBilah = new THREE.MeshPhysicalMaterial({
    clearcoat: 1, clearcoatRoughness: 0.08,
    color: 0x3b1654, roughness: 0.3, metalness: 0.2,
    emissive: 0x5b21b6, emissiveIntensity: 0.55
  });
  const bahanTepi = new THREE.MeshBasicMaterial({
    color: 0xff2fd6, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  });

  const gagang = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.0, 10), bahanGelap);
  gagang.position.y = 0.3;
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), bahanBilah);
  pommel.position.y = -0.28;

  const pelindung = new THREE.Group();
  pelindung.position.y = 0.88;
  for (const sisi of [-1, 1]) {
    const sayap = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.3), bahanGelap);
    sayap.position.set(sisi * 0.42, 0.08, 0);
    sayap.rotation.z = sisi * 0.38;
    pelindung.add(sayap);
  }
  const permata = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), bahanTepi);
  pelindung.add(permata);

  // Bilah pipih meruncing, segmen ujung bisa melengkung seperti joran.
  const segmenUjung = new THREE.Group();
  segmenUjung.position.y = 0.95;
  function bentukBilah(lebar, panjang) {
    const bentuk = new THREE.Shape();
    bentuk.moveTo(-lebar, 0);
    bentuk.lineTo(-lebar * 0.72, panjang * 0.78);
    bentuk.lineTo(0, panjang);
    bentuk.lineTo(lebar * 0.72, panjang * 0.78);
    bentuk.lineTo(lebar, 0);
    bentuk.closePath();
    return new THREE.ExtrudeGeometry(bentuk, { depth: 0.09, bevelEnabled: false });
  }
  const tepi = new THREE.Mesh(bentukBilah(0.3, 3.55), bahanTepi);
  tepi.position.z = -0.07;
  const bilah = new THREE.Mesh(bentukBilah(0.24, 3.45), bahanBilah);
  bilah.position.z = -0.045;
  segmenUjung.add(tepi, bilah);

  const ujung = new THREE.Object3D();
  ujung.name = "UjungPedang";
  ujung.position.y = 3.5;
  segmenUjung.add(ujung);

  // Halo ungu di ujung pedang, muncul saat melempar umpan.
  const halo = new THREE.Group();
  halo.name = "HaloPedang";
  const cincinHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.055, 10, 40),
    new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  const cincinDalam = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.03, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  halo.add(cincinHalo, cincinDalam);
  halo.position.y = 3.72;
  halo.rotation.x = Math.PI / 2.4;
  halo.visible = false;
  segmenUjung.add(halo);

  pedang.add(gagang, pommel, pelindung, segmenUjung);
  pedang.traverse((bagian) => { if (bagian.isMesh) bagian.castShadow = true; });
  pedang.position.set(0, -1.45, 0.18);
  pedang.rotation.x = 0.95;
  pedang.userData.ujung = ujung;
  pedang.userData.segmenUjung = segmenUjung;
  pedang.userData.halo = halo;
  return pedang;
}
