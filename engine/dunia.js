import * as THREE from "three";

function buatBalok({ ukuran, posisi, warna, kasar = 0.85 }) {
  const bahan = new THREE.MeshStandardMaterial({ color: warna, roughness: kasar });
  const balok = new THREE.Mesh(new THREE.BoxGeometry(...ukuran), bahan);
  balok.position.set(...posisi);
  balok.castShadow = true;
  balok.receiveShadow = true;
  return balok;
}

export function buatDunia(tempat) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8fd8f2);
  scene.fog = new THREE.Fog(0x8fd8f2, 45, 110);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  camera.position.set(0, 13, 24);
  camera.lookAt(0, 2, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  tempat.appendChild(renderer.domElement);

  const cahayaLangit = new THREE.HemisphereLight(0xffffff, 0x4f8f5a, 2.2);
  scene.add(cahayaLangit);

  const matahari = new THREE.DirectionalLight(0xffffff, 3.2);
  matahari.position.set(18, 28, 14);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(2048, 2048);
  matahari.shadow.camera.left = -38;
  matahari.shadow.camera.right = 38;
  matahari.shadow.camera.top = 38;
  matahari.shadow.camera.bottom = -38;
  scene.add(matahari);

  const air = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: 0x1597c9, roughness: 0.28, metalness: 0.05 })
  );
  air.rotation.x = -Math.PI / 2;
  air.position.y = -0.65;
  air.receiveShadow = true;
  scene.add(air);

  const pasir = buatBalok({ ukuran: [38, 1, 26], posisi: [0, -0.5, 0], warna: 0xf2d492 });
  const rumput = buatBalok({ ukuran: [34, 0.35, 22], posisi: [0, 0.18, 0], warna: 0x62b95d });
  scene.add(pasir, rumput);

  // Dermaga sederhana di sisi kanan pulau.
  for (let i = 0; i < 8; i++) {
    scene.add(buatBalok({
      ukuran: [2.4, 0.35, 5.6],
      posisi: [14 + i * 2.35, 0.55, 4.5],
      warna: i % 2 ? 0x9a6538 : 0xb47a45
    }));
  }
  for (const x of [15, 22, 29]) {
    for (const z of [2.1, 6.9]) {
      scene.add(buatBalok({ ukuran: [0.45, 2.2, 0.45], posisi: [x, -0.35, z], warna: 0x6f4527 }));
    }
  }

  // Pohon kotak sederhana sebagai penanda dunia 3D.
  for (const [x, z, skala] of [[-13, -6, 1], [-8, 6.5, 0.85], [6, -7.5, 0.95], [12, 8, 0.75], [-14, 3, 0.8]]) {
    const batang = buatBalok({ ukuran: [0.8, 3.2, 0.8], posisi: [x, 1.9, z], warna: 0x7a4a28 });
    const daun = buatBalok({ ukuran: [3.2 * skala, 2.6 * skala, 3.2 * skala], posisi: [x, 4.4 * skala, z], warna: 0x2f9e44 });
    scene.add(batang, daun);
  }

  function ubahUkuran() {
    const lebar = tempat.clientWidth || window.innerWidth;
    const tinggi = tempat.clientHeight || window.innerHeight;
    camera.aspect = lebar / tinggi;
    camera.updateProjectionMatrix();
    renderer.setSize(lebar, tinggi, false);
  }

  window.addEventListener("resize", ubahUkuran);
  window.addEventListener("orientationchange", ubahUkuran);
  ubahUkuran();

  return { scene, camera, renderer };
}
