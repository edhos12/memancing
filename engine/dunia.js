import * as THREE from "three";

function buatBalok({ ukuran, posisi, warna, kasar = 0.85 }) {
  const bahan = new THREE.MeshStandardMaterial({ color: warna, roughness: kasar });
  const balok = new THREE.Mesh(new THREE.BoxGeometry(...ukuran), bahan);
  balok.position.set(...posisi);
  balok.castShadow = true;
  balok.receiveShadow = true;
  return balok;
}

function buatBola({ jari, posisi, warna, skala = [1, 1, 1], tembus = 1 }) {
  const bahan = new THREE.MeshStandardMaterial({
    color: warna, roughness: 0.8, transparent: tembus < 1, opacity: tembus
  });
  const bola = new THREE.Mesh(new THREE.SphereGeometry(jari, 18, 14), bahan);
  bola.position.set(...posisi);
  bola.scale.set(...skala);
  bola.castShadow = true;
  bola.receiveShadow = true;
  return bola;
}

export function buatDunia(tempat) {
  const bendaHidup = { awan: [], tajuk: [], asap: [], gelombang: [], burung: [], kupu: [] };
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x7fd4f7);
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

  const matahariVisual = buatBola({ jari: 4, posisi: [-42, 34, -55], warna: 0xffe066 });
  matahariVisual.material = new THREE.MeshBasicMaterial({ color: 0xffe066 });
  scene.add(matahariVisual);
  for (let i = 0; i < 7; i++) {
    const awan = new THREE.Group();
    const x = -55 + i * 17, y = 24 + (i % 3) * 4, z = -38 + (i % 4) * 13;
    awan.position.set(x, y, z);
    for (const [dx, dy, r] of [[0, 0, 3.2], [3, -0.4, 2.4], [-3, -0.5, 2.2], [1.2, 0.9, 2.3]]) {
      const gumpal = buatBola({ jari: r, posisi: [dx, dy, 0], warna: 0xffffff, skala: [1.25, 0.55, 0.8], tembus: 0.92 });
      gumpal.castShadow = false;
      awan.add(gumpal);
    }
    bendaHidup.awan.push(awan);
    scene.add(awan);
  }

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

  for (let i = 0; i < 10; i++) {
    const cincin = new THREE.Mesh(
      new THREE.TorusGeometry(1.6 + (i % 3), 0.07, 8, 42),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
    );
    cincin.rotation.x = Math.PI / 2;
    cincin.position.set(-36 + i * 8.5, -0.48, i % 2 ? 24 : -24);
    cincin.userData.fase = i * 0.7;
    bendaHidup.gelombang.push(cincin);
    scene.add(cincin);
  }

  // Petak rumput, bunga, semak, dan batu supaya tanah tidak polos.
  const warnaBunga = [0xff6b9d, 0xffd93d, 0xc77dff, 0xff8c42, 0xffffff];
  for (let i = 0; i < 90; i++) {
    const x = -28 + ((i * 37) % 57);
    const z = -16 + ((i * 23) % 33);
    if (x > -24 && x < -14 && z > -12 && z < -3) continue;
    if (i % 3 === 0) {
      scene.add(buatBola({ jari: 0.16, posisi: [x, 0.72, z], warna: warnaBunga[i % warnaBunga.length] }));
      scene.add(buatBalok({ ukuran: [0.07, 0.45, 0.07], posisi: [x, 0.48, z], warna: 0x2f9e44 }));
    } else if (i % 3 === 1) {
      scene.add(buatBola({ jari: 0.55, posisi: [x, 0.48, z], warna: i % 2 ? 0x57b85c : 0x7ac74f, skala: [1.3, 0.45, 1] }));
    } else {
      const batu = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.38),
        new THREE.MeshStandardMaterial({ color: 0x9aa5ad, roughness: 0.95 })
      );
      batu.position.set(x, 0.55, z);
      batu.rotation.set(i, i * 0.7, 0);
      batu.castShadow = true;
      scene.add(batu);
    }
  }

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
      ukuran: [1.7, 0.12, 2.1],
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
  for (const x of [-2.5, 2.5]) {
    rumah.add(buatBalok({ ukuran: [1.8, 0.35, 0.35], posisi: [x, 1.85, 3.25], warna: 0x7a4a28 }));
    for (let i = -1; i <= 1; i++) {
      rumah.add(buatBola({ jari: 0.17, posisi: [x + i * 0.5, 2.15, 3.35], warna: i ? 0xff6b9d : 0xffd93d }));
    }
  }
  for (const x of [-4.6, 4.6]) {
    rumah.add(buatBalok({ ukuran: [0.22, 1.7, 0.22], posisi: [x, 0.85, 4.6], warna: 0x6f4527 }));
    const lampu = buatBola({ jari: 0.34, posisi: [x, 1.95, 4.6], warna: 0xffe08a });
    lampu.material = new THREE.MeshBasicMaterial({ color: 0xffe08a });
    rumah.add(lampu);
  }
  scene.add(rumah);
  for (let i = 0; i < 5; i++) {
    const asap = buatBola({ jari: 0.45 + i * 0.13, posisi: [-16.3, 7 + i * 0.85, -9.4], warna: 0xffffff, tembus: 0.55 });
    asap.castShadow = false;
    asap.userData.fase = i / 5;
    bendaHidup.asap.push(asap);
    scene.add(asap);
  }

  // Banyak pohon untuk menjelajah; posisi ini juga dipakai tabrakan di mesin.js.
  for (const [x, z, skala] of [
    [-27, -13, 1.1], [-27, 3, 0.95], [-24, 13, 1], [-12, -14, 0.9], [-8, 12, 1.05],
    [0, -14, 1], [4, 13, 0.9], [11, -12, 1.1], [16, 13, 0.95], [22, -13, 1],
    [25, 13, 0.85], [-2, -7, 0.8], [9, 8, 0.75], [19, -5, 0.85]
  ]) {
    const batang = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.52, 3.6, 10),
      new THREE.MeshStandardMaterial({ color: 0x7a4a28, roughness: 0.9 })
    );
    batang.position.set(x, 2, z);
    batang.castShadow = true;
    const tajuk = new THREE.Group();
    tajuk.position.set(x, 4.7 * skala, z);
    tajuk.userData.fase = x * 0.35 + z;
    tajuk.add(
      buatBola({ jari: 1.9 * skala, posisi: [0, 0, 0], warna: 0x2f9e44, skala: [1.15, 0.9, 1.15] }),
      buatBola({ jari: 1.35 * skala, posisi: [-1.15 * skala, 0.55 * skala, 0.25], warna: 0x37b24d }),
      buatBola({ jari: 1.25 * skala, posisi: [1.15 * skala, 0.65 * skala, -0.2], warna: 0x57b85c }),
      buatBola({ jari: 1.05 * skala, posisi: [0.1, 1.35 * skala, 0.35], warna: 0x7ac74f })
    );
    bendaHidup.tajuk.push(tajuk);
    scene.add(batang, tajuk);
  }

  for (let i = 0; i < 5; i++) {
    const burung = new THREE.Group();
    const badanBurung = buatBola({ jari: 0.32, posisi: [0, 0, 0], warna: 0xffffff, skala: [1.5, 0.75, 0.8] });
    const sayapKiri = buatBalok({ ukuran: [0.25, 0.07, 1.25], posisi: [0, 0.12, -0.7], warna: 0xdff4ff });
    const sayapKanan = buatBalok({ ukuran: [0.25, 0.07, 1.25], posisi: [0, 0.12, 0.7], warna: 0xdff4ff });
    burung.add(badanBurung, sayapKiri, sayapKanan);
    burung.userData = { fase: i * 1.35, sayapKiri, sayapKanan };
    bendaHidup.burung.push(burung);
    scene.add(burung);
  }
  for (let i = 0; i < 6; i++) {
    const kupu = new THREE.Group();
    const warna = [0xff6b9d, 0xc77dff, 0xffd93d][i % 3];
    kupu.add(
      buatBola({ jari: 0.22, posisi: [-0.24, 0, 0], warna, skala: [1, 0.25, 1.35] }),
      buatBola({ jari: 0.22, posisi: [0.24, 0, 0], warna, skala: [1, 0.25, 1.35] })
    );
    kupu.userData.fase = i * 1.7;
    bendaHidup.kupu.push(kupu);
    scene.add(kupu);
  }

  function updateDunia(delta, waktu) {
    air.position.y = -0.65 + Math.sin(waktu * 1.15) * 0.055;
    for (const awan of bendaHidup.awan) {
      awan.position.x += delta * 0.55;
      if (awan.position.x > 68) awan.position.x = -68;
    }
    for (const tajuk of bendaHidup.tajuk) {
      tajuk.rotation.z = Math.sin(waktu * 1.25 + tajuk.userData.fase) * 0.035;
      tajuk.rotation.x = Math.cos(waktu * 1.05 + tajuk.userData.fase) * 0.025;
    }
    for (const asap of bendaHidup.asap) {
      const t = (waktu * 0.14 + asap.userData.fase) % 1;
      asap.position.set(-16.3 + t * 1.7, 6.9 + t * 4.2, -9.4);
      asap.scale.setScalar(0.75 + t * 1.15);
      asap.material.opacity = 0.55 * (1 - t);
    }
    for (const cincin of bendaHidup.gelombang) {
      const t = (waktu * 0.22 + cincin.userData.fase) % 1;
      cincin.scale.setScalar(0.75 + t * 0.9);
      cincin.material.opacity = 0.45 * (1 - t);
    }
    for (const burung of bendaHidup.burung) {
      const t = waktu * 0.16 + burung.userData.fase;
      burung.position.set(Math.cos(t) * 34, 19 + Math.sin(waktu * 0.9 + burung.userData.fase) * 1.6, Math.sin(t) * 27);
      burung.rotation.y = -t;
      const kepak = Math.sin(waktu * 9 + burung.userData.fase) * 0.65;
      burung.userData.sayapKiri.rotation.x = kepak;
      burung.userData.sayapKanan.rotation.x = -kepak;
    }
    bendaHidup.kupu.forEach((kupu, i) => {
      const t = waktu * 0.55 + kupu.userData.fase;
      kupu.position.set(-10 + i * 5 + Math.sin(t * 1.7) * 2.2, 1.7 + Math.sin(waktu * 2.4 + i) * 0.45, 9 - i * 3 + Math.cos(t) * 2);
      kupu.rotation.y = t;
      kupu.scale.y = 0.65 + Math.abs(Math.sin(waktu * 11 + i)) * 0.7;
    });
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

  return { scene, camera, renderer, updateDunia };
}
