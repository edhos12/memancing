import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

function teksturProsedural(jenis, ulangX = 4, ulangY = 4) {
  const kanvas = document.createElement("canvas");
  kanvas.width = kanvas.height = 256;
  const k = kanvas.getContext("2d");
  const acak = (benih) => { const x = Math.sin(benih * 127.1) * 43758.5453; return x - Math.floor(x); };
  if (jenis === "kayu") {
    k.fillStyle = "#a9743f"; k.fillRect(0, 0, 256, 256);
    for (let papan = 0; papan < 4; papan++) {
      k.fillStyle = papan % 2 ? "#b57f47" : "#9c6836";
      k.fillRect(0, papan * 64, 256, 64);
      k.fillStyle = "rgba(70,40,15,.75)"; k.fillRect(0, papan * 64, 256, 4);
      for (let i = 0; i < 26; i++) {
        k.strokeStyle = `rgba(90,55,20,${0.16 + acak(papan * 40 + i) * 0.25})`;
        k.lineWidth = 1 + acak(i + papan) * 2;
        k.beginPath();
        const y = papan * 64 + 8 + acak(i * 3 + papan) * 50;
        k.moveTo(0, y); k.bezierCurveTo(80, y + 4, 170, y - 4, 256, y + 2); k.stroke();
      }
    }
  } else if (jenis === "rumput") {
    k.fillStyle = "#57ad4e"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2600; i++) {
      const x = acak(i) * 256, y = acak(i + 5000) * 256;
      k.fillStyle = ["#6cc45e", "#479a40", "#82d46f", "#3f8f3c"][i % 4];
      k.fillRect(x, y, 2, 5 + acak(i + 9) * 6);
    }
  } else if (jenis === "pasir") {
    k.fillStyle = "#f0d48e"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2200; i++) {
      k.fillStyle = ["#e6c47c", "#f7e2a8", "#dcb96f"][i % 3];
      k.beginPath(); k.arc(acak(i) * 256, acak(i + 7000) * 256, 1 + acak(i + 3) * 2.2, 0, 7); k.fill();
    }
  } else if (jenis === "genteng") {
    k.fillStyle = "#b84a39"; k.fillRect(0, 0, 256, 256);
    for (let baris = 0; baris < 6; baris++) for (let kolom = 0; kolom < 6; kolom++) {
      k.fillStyle = (baris + kolom) % 2 ? "#c85543" : "#a83f30";
      k.beginPath(); k.arc(kolom * 43 + 21, baris * 43 + 38, 22, Math.PI, 0); k.fill();
      k.strokeStyle = "rgba(90,25,15,.6)"; k.stroke();
    }
  } else if (jenis === "kulit") {
    k.fillStyle = "#7a5230"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 70; i++) {
      k.strokeStyle = `rgba(${40 + acak(i) * 40},${24 + acak(i + 2) * 26},10,${0.35 + acak(i + 4) * 0.4})`;
      k.lineWidth = 2 + acak(i + 6) * 5;
      k.beginPath();
      const x = acak(i + 8) * 256;
      k.moveTo(x, 0); k.bezierCurveTo(x + 14, 80, x - 14, 170, x + 6, 256); k.stroke();
    }
    for (let i = 0; i < 26; i++) {
      k.fillStyle = "rgba(160,116,72,.5)";
      k.beginPath(); k.ellipse(acak(i + 30) * 256, acak(i + 60) * 256, 5 + acak(i) * 9, 12 + acak(i + 3) * 18, 0.2, 0, 7); k.fill();
    }
  } else if (jenis === "daun") {
    k.fillStyle = "#2f9e44"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = acak(i) * 256, y = acak(i + 4000) * 256, a = acak(i + 7) * 6.28;
      k.save(); k.translate(x, y); k.rotate(a);
      k.fillStyle = ["#37b24d", "#57b85c", "#7ac74f", "#27853a", "#94d82d"][i % 5];
      k.beginPath(); k.ellipse(0, 0, 5 + acak(i + 2) * 6, 11 + acak(i + 4) * 10, 0, 0, 7); k.fill();
      k.strokeStyle = "rgba(20,80,30,.55)"; k.lineWidth = 1.4;
      k.beginPath(); k.moveTo(0, -11); k.lineTo(0, 11); k.stroke();
      k.restore();
    }
  } else if (jenis === "dinding") {
    k.fillStyle = "#fff1cf"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      k.fillStyle = ["#f7e3b8", "#fff8e2", "#eed9ab"][i % 3];
      k.fillRect(acak(i) * 256, acak(i + 8000) * 256, 3, 3);
    }
    k.strokeStyle = "rgba(190,160,110,.35)"; k.lineWidth = 2;
    for (let y = 42; y < 256; y += 42) { k.beginPath(); k.moveTo(0, y); k.lineTo(256, y); k.stroke(); }
  } else if (jenis === "batu") {
    k.fillStyle = "#a8b0b8"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      k.fillStyle = ["#98a2ab", "#bcc4cc", "#8b959f", "#c9d1d8"][i % 4];
      k.beginPath();
      k.ellipse(acak(i) * 256, acak(i + 6000) * 256, 14 + acak(i + 2) * 34, 9 + acak(i + 4) * 20, acak(i + 6) * 3, 0, 7);
      k.fill();
    }
    for (let i = 0; i < 40; i++) {
      k.strokeStyle = "rgba(90,100,110,.4)"; k.lineWidth = 1.2;
      k.beginPath();
      const x = acak(i + 20) * 256, y = acak(i + 40) * 256;
      k.moveTo(x, y); k.lineTo(x + 24 - acak(i) * 48, y + 18); k.stroke();
    }
  } else if (jenis === "air") {
    k.fillStyle = "#1aa3cf"; k.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      k.strokeStyle = `rgba(255,255,255,${0.1 + acak(i) * 0.28})`;
      k.lineWidth = 1.5 + acak(i + 2) * 2.5;
      k.beginPath();
      const x = acak(i + 11) * 256, y = acak(i + 9000) * 256, p = 18 + acak(i + 5) * 42;
      k.moveTo(x, y); k.quadraticCurveTo(x + p / 2, y - 5, x + p, y); k.stroke();
    }
  }
  const tekstur = new THREE.CanvasTexture(kanvas);
  tekstur.wrapS = tekstur.wrapT = THREE.RepeatWrapping;
  tekstur.repeat.set(ulangX, ulangY);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  tekstur.anisotropy = 8;
  return tekstur;
}

function buatBalok({ ukuran, posisi, warna, kasar = 0.85, tekstur = null }) {
  const bahan = new THREE.MeshStandardMaterial({
    color: tekstur ? 0xffffff : warna, roughness: kasar, map: tekstur
  });
  const balok = new THREE.Mesh(new THREE.BoxGeometry(...ukuran), bahan);
  balok.position.set(...posisi);
  balok.castShadow = true;
  balok.receiveShadow = true;
  return balok;
}

function buatBola({ jari, posisi, warna, skala = [1, 1, 1], tembus = 1, tekstur = null }) {
  const bahan = new THREE.MeshStandardMaterial({
    color: tekstur ? 0xffffff : warna, roughness: 0.8, transparent: tembus < 1, opacity: tembus, map: tekstur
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
  scene.fog = new THREE.Fog(0xa8ddf2, 75, 190);
  const langit = new THREE.Mesh(
    new THREE.SphereGeometry(240, 24, 14),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 0.5 + 0.5, 0.0, 1.0); vec3 c = mix(vec3(0.86,0.95,1.0), vec3(0.25,0.62,0.95), pow(h, 0.75)); gl_FragColor = vec4(c, 1.0); }"
    })
  );
  scene.add(langit);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  camera.position.set(0, 13, 24);
  camera.lookAt(0, 2, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  tempat.appendChild(renderer.domElement);

  const cahayaLangit = new THREE.HemisphereLight(0xcfeaff, 0x5a9a63, 1.55);
  scene.add(cahayaLangit);

  const matahari = new THREE.DirectionalLight(0xfff1d6, 3.4);
  matahari.position.set(30, 42, 22);
  matahari.castShadow = true;
  matahari.shadow.mapSize.set(2048, 2048);
  matahari.shadow.camera.left = -62;
  matahari.shadow.camera.right = 62;
  matahari.shadow.camera.top = 62;
  matahari.shadow.camera.bottom = -62;
  matahari.shadow.bias = -0.0004;
  matahari.shadow.normalBias = 0.6;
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

  const teksturAir = teksturProsedural("air", 26, 26);
  const air = new THREE.Mesh(
    new THREE.PlaneGeometry(280, 280),
    new THREE.MeshPhysicalMaterial({
      clearcoat: 1, clearcoatRoughness: 0.12,
      map: teksturAir, color: 0xbfefff, roughness: 0.14, metalness: 0.08,
      transparent: true, opacity: 0.94
    })
  );
  air.rotation.x = -Math.PI / 2;
  air.position.y = -0.65;
  air.receiveShadow = true;
  scene.add(air);

  const pasir = buatBalok({ ukuran: [104, 1, 66], posisi: [0, -0.5, 0], warna: 0xf2d492, tekstur: teksturProsedural("pasir", 22, 14) });
  const rumput = buatBalok({ ukuran: [98, 0.35, 58], posisi: [0, 0.18, 0], warna: 0x62b95d, tekstur: teksturProsedural("rumput", 26, 16) });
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
      scene.add(buatBalok({ ukuran: [0.07, 0.45, 0.07], posisi: [x, 0.48, z], warna: 0x2f9e44, tekstur: teksturProsedural("daun", 3, 2) }));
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
  for (let i = 0; i < 14; i++) {
    scene.add(buatBalok({
      ukuran: [2.6, 0.35, 8],
      posisi: [47 + i * 2.55, 0.55, 6],
      warna: i % 2 ? 0x9a6538 : 0xb47a45, tekstur: teksturProsedural("kayu", 1, 2)
    }));
  }
  for (const x of [49, 59, 69, 79]) {
    for (const z of [2.6, 9.4]) {
      scene.add(buatBalok({ ukuran: [0.45, 2.2, 0.45], posisi: [x, -0.35, z], warna: 0x6f4527 }));
    }
  }

  // Instancing: ribuan rumput, bunga, batu digambar murah dalam 3 panggilan.
  const dummy = new THREE.Object3D();
  const acakPos = (i, geser) => {
    const x = -47 + ((i * 37 + geser) % 95) + Math.sin(i * 12.9) * 0.7;
    const z = -27 + ((i * 23 + geser * 2) % 55) + Math.cos(i * 7.7) * 0.7;
    return [x, z];
  };
  const rumputInst = new THREE.InstancedMesh(
    new THREE.ConeGeometry(0.16, 0.55, 5),
    new THREE.MeshStandardMaterial({ color: 0x3f9e46, roughness: 0.9 }), 900);
  for (let i = 0; i < 900; i++) {
    const [x, z] = acakPos(i, 3);
    dummy.position.set(x, 0.62, z);
    dummy.rotation.set(Math.sin(i) * 0.18, i, Math.cos(i) * 0.18);
    const sk = 0.7 + (i % 5) * 0.16;
    dummy.scale.set(sk, sk, sk);
    dummy.updateMatrix();
    rumputInst.setMatrixAt(i, dummy.matrix);
  }
  scene.add(rumputInst);
  const bungaInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.14, 8, 6),
    new THREE.MeshStandardMaterial({ roughness: 0.6 }), 260);
  const warnaInst = [0xff6b9d, 0xffd93d, 0xc77dff, 0xff8c42, 0xffffff].map(c => new THREE.Color(c));
  for (let i = 0; i < 260; i++) {
    const [x, z] = acakPos(i, 17);
    dummy.position.set(x, 0.78, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 0.75, 1);
    dummy.updateMatrix();
    bungaInst.setMatrixAt(i, dummy.matrix);
    bungaInst.setColorAt(i, warnaInst[i % warnaInst.length]);
  }
  scene.add(bungaInst);
  const batuInst = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(0.3),
    new THREE.MeshStandardMaterial({ map: teksturProsedural("batu", 1, 1), roughness: 0.95 }), 140);
  for (let i = 0; i < 140; i++) {
    const [x, z] = acakPos(i, 31);
    dummy.position.set(x, 0.5, z);
    dummy.rotation.set(i, i * 0.7, 0);
    const sk = 0.5 + (i % 4) * 0.3;
    dummy.scale.set(sk, sk * 0.7, sk);
    dummy.updateMatrix();
    batuInst.setMatrixAt(i, dummy.matrix);
  }
  batuInst.castShadow = true;
  scene.add(batuInst);

  // Practical Lights: lampu dermaga yang terlihat ikut menerangi sekitarnya.
  for (const x of [51, 63, 75]) {
    scene.add(buatBalok({ ukuran: [0.22, 2.6, 0.22], posisi: [x, 1.9, 2.8], warna: 0x6f4527 }));
    const bohlam = buatBola({ jari: 0.34, posisi: [x, 3.35, 2.8], warna: 0xffd98a });
    bohlam.material = new THREE.MeshBasicMaterial({ color: 0xffe6a8 });
    bohlam.castShadow = false;
    scene.add(bohlam);
    const cahayaLampu = new THREE.PointLight(0xffc978, 14, 13, 1.8);
    cahayaLampu.position.set(x, 3.35, 2.8);
    scene.add(cahayaLampu);
  }

  // Jalan batu dari rumah ke dermaga supaya pulau terasa bisa dijelajahi.
  for (let i = 0; i < 18; i++) {
    scene.add(buatBalok({
      ukuran: [1.7, 0.12, 2.1],
      posisi: [-14 + i * 2.6, 0.42, 2 + Math.sin(i * 0.55) * 1.6],
      warna: i % 2 ? 0xd8cfb8 : 0xcbbfa5, tekstur: teksturProsedural("batu", 1, 1)
    }));
  }

  // Rumah nelayan di sisi barat pulau.
  const rumah = new THREE.Group();
  rumah.position.set(-19, 0.35, -8);
  const dinding = buatBalok({ ukuran: [8, 4.4, 6], posisi: [0, 2.2, 0], warna: 0xfff1cf, tekstur: teksturProsedural("dinding", 3, 2) });
  const atapKiri = buatBalok({ ukuran: [5.4, 0.35, 7], posisi: [-2.15, 5.35, 0], warna: 0xb84a39, tekstur: teksturProsedural("genteng", 3, 3) });
  atapKiri.rotation.z = 0.62;
  const atapKanan = buatBalok({ ukuran: [5.4, 0.35, 7], posisi: [2.15, 5.35, 0], warna: 0xc85543, tekstur: teksturProsedural("genteng", 3, 3) });
  atapKanan.rotation.z = -0.62;
  const pintu = buatBalok({ ukuran: [1.5, 2.8, 0.18], posisi: [0, 1.4, 3.08], warna: 0x7a4a28, tekstur: teksturProsedural("kayu", 1, 1) });
  const jendelaKiri = buatBalok({ ukuran: [1.5, 1.4, 0.16], posisi: [-2.5, 2.7, 3.08], warna: 0x8fd8f2 });
  const jendelaKanan = buatBalok({ ukuran: [1.5, 1.4, 0.16], posisi: [2.5, 2.7, 3.08], warna: 0x8fd8f2 });
  const teras = buatBalok({ ukuran: [6.5, 0.3, 2.2], posisi: [0, 0.15, 4], warna: 0xb47a45, tekstur: teksturProsedural("kayu", 3, 1) });
  const cerobong = buatBalok({ ukuran: [0.9, 2.2, 0.9], posisi: [2.7, 6.1, -1.4], warna: 0x9b5a4a, tekstur: teksturProsedural("batu", 1, 2) });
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

  // Teras toko di tanah lebih tinggi sisi utara, seperti susunan pulau utama.
  const terasToko = buatBalok({ ukuran: [52, 2.2, 14], posisi: [2, 1.1, -21], warna: 0xd8cfb8, tekstur: teksturProsedural("batu", 10, 3) });
  scene.add(terasToko);
  for (let i = 0; i < 5; i++) {
    scene.add(buatBalok({
      ukuran: [7, 0.45, 1.6], posisi: [2, 0.35 + i * 0.45, -12.6 + i * 0.1],
      warna: 0xcbbfa5, tekstur: teksturProsedural("batu", 2, 1)
    }));
  }
  const warnaToko = [0xff8c42, 0x4dabf7, 0xff6b9d, 0x51cf66];
  warnaToko.forEach((warna, i) => {
    const x = -18 + i * 13;
    const toko = new THREE.Group();
    toko.position.set(x, 2.2, -22);
    toko.add(buatBalok({ ukuran: [9, 6, 8], posisi: [0, 3, 0], warna, tekstur: teksturProsedural("dinding", 3, 2) }));
    const atapToko = buatBalok({ ukuran: [10.4, 0.5, 9.4], posisi: [0, 6.4, 0], warna: 0xb84a39, tekstur: teksturProsedural("genteng", 4, 3) });
    atapToko.rotation.z = 0.08;
    toko.add(atapToko);
    toko.add(buatBalok({ ukuran: [2.2, 3.6, 0.2], posisi: [0, 1.8, 4.05], warna: 0x7a4a28, tekstur: teksturProsedural("kayu", 1, 1) }));
    toko.add(buatBalok({ ukuran: [6.4, 1.5, 0.18], posisi: [0, 5, 4.06], warna: 0xfff3bf }));
    for (const jx of [-2.8, 2.8]) {
      toko.add(buatBalok({ ukuran: [1.7, 1.7, 0.16], posisi: [jx, 3.2, 4.05], warna: 0xbfe9ff }));
    }
    scene.add(toko);
  });
  // Papan jual dan papan peringkat versi sendiri di pangkal dermaga.
  for (const [x, z, warnaPapan] of [[44, 12, 0x51cf66], [44, -1, 0xffd43b]]) {
    scene.add(buatBalok({ ukuran: [0.35, 3.4, 0.35], posisi: [x, 1.7, z], warna: 0x6f4527, tekstur: teksturProsedural("kulit", 1, 2) }));
    scene.add(buatBalok({ ukuran: [4.6, 2.2, 0.25], posisi: [x, 3.9, z], warna: warnaPapan, tekstur: teksturProsedural("kayu", 2, 1) }));
  }

  // Banyak pohon untuk menjelajah; posisi ini juga dipakai tabrakan di mesin.js.
  for (const [x, z, skala] of [
    [-27, -13, 1.1], [-27, 3, 0.95], [-24, 13, 1], [-12, -14, 0.9], [-8, 12, 1.05],
    [0, -14, 1], [4, 13, 0.9], [11, -12, 1.1], [16, 13, 0.95], [22, -13, 1],
    [25, 13, 0.85], [-2, -7, 0.8], [9, 8, 0.75], [19, -5, 0.85],
    [-42, -20, 1.15], [-38, 18, 1], [-30, -24, 0.95], [32, -22, 1.1],
    [40, 16, 0.95], [36, -8, 0.9], [-44, 2, 0.9], [14, 24, 1], [-16, 24, 0.9]
  ]) {
    const batang = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.56, 3.6, 10),
      new THREE.MeshStandardMaterial({ map: teksturProsedural("kulit", 2, 3), roughness: 0.95 })
    );
    batang.position.set(x, 2, z);
    batang.castShadow = true;
    for (const arah of [-1, 1]) {
      const cabang = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.22, 1.7, 7),
        batang.material
      );
      cabang.position.set(x + arah * 0.55, 3.9, z);
      cabang.rotation.z = arah * -0.75;
      cabang.castShadow = true;
      scene.add(cabang);
    }
    const tajuk = new THREE.Group();
    tajuk.position.set(x, 4.7 * skala, z);
    tajuk.userData.fase = x * 0.35 + z;
    tajuk.add(
      buatBola({ jari: 1.9 * skala, posisi: [0, 0, 0], warna: 0x2f9e44, tekstur: teksturProsedural("daun", 3, 2), skala: [1.15, 0.9, 1.15] }),
      buatBola({ jari: 1.35 * skala, posisi: [-1.15 * skala, 0.55 * skala, 0.25], warna: 0x37b24d, tekstur: teksturProsedural("daun", 3, 2) }),
      buatBola({ jari: 1.25 * skala, posisi: [1.15 * skala, 0.65 * skala, -0.2], warna: 0x57b85c, tekstur: teksturProsedural("daun", 3, 2) }),
      buatBola({ jari: 1.05 * skala, posisi: [0.1, 1.35 * skala, 0.35], warna: 0x7ac74f, tekstur: teksturProsedural("daun", 3, 2) })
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
    teksturAir.offset.set(waktu * 0.008, waktu * 0.005);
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

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(960, 540), 0.55, 0.7, 0.82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function ubahUkuran() {
    const lebar = tempat.clientWidth || window.innerWidth;
    const tinggi = tempat.clientHeight || window.innerHeight;
    camera.aspect = lebar / tinggi;
    camera.updateProjectionMatrix();
    renderer.setSize(lebar, tinggi, false);
    composer.setSize(lebar, tinggi);
  }

  window.addEventListener("resize", ubahUkuran);
  window.addEventListener("orientationchange", ubahUkuran);
  ubahUkuran();

  return { scene, camera, renderer, updateDunia, render: () => composer.render() };
}
