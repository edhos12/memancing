import * as THREE from "three";

// Efek rod Judgement Sword versi void ungu, dibuat sendiri dari prinsipnya:
// sigil tergambar di air, pedang cahaya turun, pilar cahaya, larut jadi mote.
// Aktif setiap melempar umpan, di atas titik air tujuan.
export function buatEfekJudgementSword(scene) {
  const grup = new THREE.Group();
  grup.visible = false;
  scene.add(grup);

  const bahanCahaya = (warna, opacity) => new THREE.MeshBasicMaterial({
    color: warna, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });

  const sigil = new THREE.Group();
  const cincinLuar = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.07, 8, 64), bahanCahaya(0xd946ef, 0.95));
  cincinLuar.rotation.x = Math.PI / 2;
  const cincinDalam = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.05, 8, 56), bahanCahaya(0xffffff, 0.9));
  cincinDalam.rotation.x = Math.PI / 2;
  sigil.add(cincinLuar, cincinDalam);
  for (let i = 0; i < 5; i++) {
    const garis = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.05, 0.09), bahanCahaya(0xe879f9, 0.85));
    garis.rotation.y = (i / 5) * Math.PI * 2;
    garis.position.y = 0.02;
    sigil.add(garis);
  }
  sigil.position.y = -0.36;
  grup.add(sigil);

  const haloLangit = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.09, 10, 56), bahanCahaya(0xd946ef, 0.95));
  haloLangit.rotation.x = Math.PI / 2;
  haloLangit.position.y = 10.5;
  grup.add(haloLangit);

  // Pedang cahaya raksasa, ujung menghadap ke bawah.
  const pedang = new THREE.Group();
  const bentuk = new THREE.Shape();
  bentuk.moveTo(-0.55, 0); bentuk.lineTo(-0.4, -4.6); bentuk.lineTo(0, -6.2);
  bentuk.lineTo(0.4, -4.6); bentuk.lineTo(0.55, 0); bentuk.closePath();
  const bilah = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bentuk, { depth: 0.22, bevelEnabled: false }),
    bahanCahaya(0xf5d0fe, 0.92)
  );
  bilah.position.z = -0.11;
  const inti = new THREE.Mesh(new THREE.BoxGeometry(0.34, 5.6, 0.3), bahanCahaya(0xa21caf, 0.85));
  inti.position.y = -2.6;
  const pelindung = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 0.5), bahanCahaya(0xd946ef, 0.95));
  pelindung.position.y = 0.25;
  const gagang = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.6, 10), bahanCahaya(0x701a75, 0.95));
  gagang.position.y = 1.15;
  pedang.add(bilah, inti, pelindung, gagang);
  grup.add(pedang);

  const pilar = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 2.3, 11, 24, 1, true),
    bahanCahaya(0xc026d3, 0.32)
  );
  pilar.position.y = 5;
  grup.add(pilar);

  const jumlahPartikel = 160;
  const posisi = new Float32Array(jumlahPartikel * 3);
  const kecepatan = [];
  for (let i = 0; i < jumlahPartikel; i++) {
    const sudut = Math.random() * Math.PI * 2;
    const jari = 0.4 + Math.random() * 2.4;
    posisi[i * 3] = Math.cos(sudut) * jari;
    posisi[i * 3 + 1] = Math.random() * 1.2;
    posisi[i * 3 + 2] = Math.sin(sudut) * jari;
    kecepatan.push(1.2 + Math.random() * 2.6);
  }
  const geometriPartikel = new THREE.BufferGeometry();
  geometriPartikel.setAttribute("position", new THREE.BufferAttribute(posisi, 3));
  const partikel = new THREE.Points(geometriPartikel, new THREE.PointsMaterial({
    color: 0xf0abfc, size: 0.22, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  grup.add(partikel);

  let waktuEfek = 99;
  const DURASI = 2.4;
  function mulai(titik) {
    grup.position.set(titik.x, 0, titik.z);
    grup.visible = true;
    waktuEfek = 0;
  }
  function update(delta) {
    if (waktuEfek >= DURASI) { grup.visible = false; return; }
    waktuEfek += delta;
    const t = waktuEfek;
    // 0-0.6 sigil + halo tergambar membesar dan berputar
    const gambar = Math.min(1, t / 0.6);
    sigil.scale.setScalar(0.3 + gambar * 0.7);
    sigil.rotation.y = t * 1.6;
    haloLangit.scale.setScalar(0.3 + gambar * 0.7);
    haloLangit.rotation.z = -t * 1.2;
    // 0.5-1.0 pedang turun menghunjam
    const turun = THREE.MathUtils.clamp((t - 0.5) / 0.5, 0, 1);
    const meluncur = turun * turun;
    pedang.position.y = 11.5 - meluncur * 5.6;
    pedang.visible = t > 0.45;
    // pilar menyala saat pedang menancap, lalu memudar
    const nyala = t < 1 ? turun : Math.max(0, 1 - (t - 1) / 1.2);
    pilar.material.opacity = 0.34 * nyala;
    pilar.scale.x = pilar.scale.z = 0.6 + nyala * 0.6;
    // mote naik dan pedang larut di akhir
    const larut = THREE.MathUtils.clamp((t - 1.7) / 0.7, 0, 1);
    pedang.traverse((b) => { if (b.isMesh) b.material.opacity = (b === bilah ? 0.92 : 0.9) * (1 - larut); });
    const pos = geometriPartikel.attributes.position;
    for (let i = 0; i < jumlahPartikel; i++) {
      pos.array[i * 3 + 1] += kecepatan[i] * delta * (t > 0.9 ? 1 : 0.25);
      if (pos.array[i * 3 + 1] > 7) pos.array[i * 3 + 1] = 0;
    }
    pos.needsUpdate = true;
    partikel.material.opacity = 0.95 * (t < 1.9 ? 1 : Math.max(0, 1 - (t - 1.9) / 0.5));
    const pudar = t > 2 ? Math.max(0, 1 - (t - 2) / 0.4) : 1;
    cincinLuar.material.opacity = 0.95 * pudar;
    cincinDalam.material.opacity = 0.9 * pudar;
    haloLangit.material.opacity = 0.95 * pudar;
  }
  return { mulai, update };
}
