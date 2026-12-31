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
  scene.fog = new THREE.Fog(0x8fd8f2, 70, 170);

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
  matahari.position.set(30, 42, 22);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(2048, 2048);
  matahari.shadow.camera.left = -62;
  matahari.shadow.camera.right = 62;
  matahari.shadow.camera.top = 62;
  matahari.shadow.camera.bottom = -62;
  scene.add(matahari);

  const air = new THREE.Mesh(
    new THREE.PlaneGeometry(280, 280),
    new THREE.MeshStandardMaterial({ color: 0x1597c9, roughness: 0.28, metalness: 0.05 })
  );
  air.rotation.x = -Math.PI / 2;
  air.position.y = -0.65;
  air.receiveShadow = true;
  scene.add(air);

  const pasir = buatBalok({ ukuran: [64, 1, 40], posisi: [0, -0.5, 0], warna: 0xf2d492 });
  const rumput = buatBalok({ ukuran: [60, 0.35, 36], posisi: [0, 0.18, 0], warna: 0x62b95d });
  scene.add(pasir, rumput);

  // Dermaga sederhana di sisi kanan pulau.
  for (let i = 0; i < 9; i++) {
    scene.add(buatBalok({
      ukuran: [2.6, 0.35, 6],
      posisi: [28 + i * 2.55, 0.55, 6],
      warna: i % 2 ? 0x9a6538 : 0xb47a45
    }));
  }
  for (const x of [30, 38, 46]) {
    for (const z of [3.4, 8.6]) {
      scene.add(buatBalok({ ukuran: [0.45, 2.2, 0.45], posisi: [x, -0.35, z], warna: 0x6f4527 }));
    }
  }

  // Jalan batu dari rumah ke dermaga supaya pulau terasa bisa dijelajahi.
  for (let i = 0; i < 18; i++) {
    scene.add(buatBalok({
      ukuran: [2.2, 0.12, 2.6],
      posisi: [-14 + i * 2.6, 0.42, 2 + Math.sin(i * 0.55) * 1.6],
      warna: i % 2 ? 0xd8cfb8 : 0xcbbfa5
    }));
  }

  // Rumah nelayan di sisi barat pulau.
  const rumah = new THREE.Group();
  rumah.position.set(-19, 0.35, -8);
  const dinding = buatBalok({ ukuran: [8, 4.4, 6], posisi: [0, 2.2, 0], warna: 0xfff1cf });
  const atapKiri = buatBalok({ ukuran: [5.4, 0.35, 7], posisi: [-2.15, 5.35, 0], warna: 0xb84a39 });
  atapKiri.rotation.z = 0.62;
  const atapKanan = buatBalok({ ukuran: [5.4, 0.35, 7], posisi: [2.15, 5.35, 0], warna: 0xc85543 });
  atapKanan.rotation.z = -0.62;
  const pintu = buatBalok({ ukuran: [1.5, 2.8, 0.18], posisi: [0, 1.4, 3.08], warna: 0x7a4a28 });
  const jendelaKiri = buatBalok({ ukuran: [1.5, 1.4, 0.16], posisi: [-2.5, 2.7, 3.08], warna: 0x8fd8f2 });
  const jendelaKanan = buatBalok({ ukuran: [1.5, 1.4, 0.16], posisi: [2.5, 2.7, 3.08], warna: 0x8fd8f2 });
  const teras = buatBalok({ ukuran: [6.5, 0.3, 2.2], posisi: [0, 0.15, 4], warna: 0xb47a45 });
  const cerobong = buatBalok({ ukuran: [0.9, 2.2, 0.9], posisi: [2.7, 6.1, -1.4], warna: 0x9b5a4a });
  rumah.add(dinding, atapKiri, atapKanan, pintu, jendelaKiri, jendelaKanan, teras, cerobong);
  scene.add(rumah);

  // Banyak pohon untuk menjelajah; posisi ini juga dipakai tabrakan di mesin.js.
  for (const [x, z, skala] of [
    [-27, -13, 1.1], [-27, 3, 0.95], [-24, 13, 1], [-12, -14, 0.9], [-8, 12, 1.05],
    [0, -14, 1], [4, 13, 0.9], [11, -12, 1.1], [16, 13, 0.95], [22, -13, 1],
    [25, 13, 0.85], [-2, -7, 0.8], [9, 8, 0.75], [19, -5, 0.85]
  ]) {
    const batang = buatBalok({ ukuran: [0.85, 3.4, 0.85], posisi: [x, 2, z], warna: 0x7a4a28 });
    const daun = buatBalok({ ukuran: [3.4 * skala, 2.8 * skala, 3.4 * skala], posisi: [x, 4.7 * skala, z], warna: 0x2f9e44 });
    const daunAtas = buatBalok({ ukuran: [2.2 * skala, 1.8 * skala, 2.2 * skala], posisi: [x, 6.2 * skala, z], warna: 0x37b24d });
    scene.add(batang, daun, daunAtas);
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
