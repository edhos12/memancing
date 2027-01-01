import * as THREE from "three";
import { buatPedangVoid } from "../assets/rod/pedang-void.js";
import { buatEfekJudgementSword } from "../assets/efek/judgement-sword.js";

export const DAFTAR_IKAN = [
  { nama: "Ikan Daun", warnaTanda: "#7ee787", rarity: "Common", warna: 0x69c24a, berat: [0.2, 1.2], peluang: 24 },
  { nama: "Ikan Pasir", warnaTanda: "#ffe08a", rarity: "Common", warna: 0xe8c96a, berat: [0.3, 1.8], peluang: 20 },
  { nama: "Ikan Lumut", warnaTanda: "#7ee787", rarity: "Common", warna: 0x4d9b57, berat: [0.2, 1.5], peluang: 16 },
  { nama: "Ikan Kerang", warnaTanda: "#a8e063", rarity: "Uncommon", warna: 0xd9a7c7, berat: [0.5, 2.4], peluang: 12 },
  { nama: "Ikan Awan", warnaTanda: "#a8e063", rarity: "Uncommon", warna: 0xdff4ff, berat: [0.4, 2.2], peluang: 9 },
  { nama: "Ikan Karang Biru", warnaTanda: "#38b6ff", rarity: "Rare", warna: 0x2f9be8, berat: [0.8, 3.5], peluang: 7 },
  { nama: "Ikan Bambu", warnaTanda: "#38b6ff", rarity: "Rare", warna: 0x3fae6a, berat: [0.7, 3.2], peluang: 5 },
  { nama: "Ikan Senja", warnaTanda: "#c77dff", rarity: "Epic", warna: 0xff7a45, berat: [1.5, 6], peluang: 3.2 },
  { nama: "Ikan Petir", warnaTanda: "#c77dff", rarity: "Epic", warna: 0xffe14d, berat: [1.2, 5], peluang: 2 },
  { nama: "Ikan Mahkota Emas", warnaTanda: "#ffd60a", rarity: "Legendary", warna: 0xffc928, berat: [3, 12], peluang: 1 },
  { nama: "Ikan Bulan Perak", warnaTanda: "#ffd60a", rarity: "Legendary", warna: 0xc0d6e4, berat: [2.5, 10], peluang: 0.6 },
  { nama: "Leviathan Kecil", warnaTanda: "#ff4d6d", rarity: "Mythic", warna: 0x7b2ff7, berat: [8, 25], peluang: 0.18 },
  { nama: "Ikan Gerhana", warnaTanda: "#ffffff", rarity: "Secret", warna: 0x1b263b, berat: [5, 20], peluang: 0.04 }
];

const DAFTAR_MUTASI = [
  { nama: "", peluang: 88, pengali: 1 },
  { nama: "Albino", peluang: 4, pengali: 2, warna: 0xffffff },
  { nama: "Golden", peluang: 3, pengali: 3, warna: 0xffd60a },
  { nama: "Frozen", peluang: 2, pengali: 4, warna: 0x9be7ff },
  { nama: "Volcanic", peluang: 1.5, pengali: 5, warna: 0xff5a3c },
  { nama: "Prismatic", peluang: 0.5, pengali: 10, warna: 0xff4dd2 }
];

function bahan(warna) {
  return new THREE.MeshStandardMaterial({ color: warna, roughness: 0.65 });
}

function buatJoran() {
  const joran = new THREE.Group();
  joran.name = "Joran";

  const gagang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.11, 1.1, 10),
    bahan(0x6f4527)
  );
  gagang.position.y = 0.35;

  const batang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.075, 1.9, 10),
    bahan(0x2f6f5e)
  );
  batang.position.y = 1.65;
  const segmenUjung = new THREE.Group();
  segmenUjung.position.y = 2.55;
  const batangUjung = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.05, 1.85, 10),
    bahan(0x3b8a72)
  );
  batangUjung.position.y = 0.92;
  segmenUjung.add(batangUjung);

  const gulungan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.16, 16),
    bahan(0xd94f4f)
  );
  gulungan.rotation.z = Math.PI / 2;
  gulungan.position.set(0.18, 0.85, 0);

  const ujung = new THREE.Object3D();
  ujung.name = "UjungJoran";
  ujung.position.y = 1.86;

  segmenUjung.add(ujung);
  joran.add(gagang, batang, gulungan, segmenUjung);
  joran.position.set(0, -1.45, 0.18);
  joran.rotation.x = 0.95;
  joran.userData.ujung = ujung;
  joran.userData.segmenUjung = segmenUjung;
  return joran;
}

function buatPelampung() {
  const grup = new THREE.Group();
  const atas = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), bahan(0xe83a30));
  const bawah = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), bahan(0xffffff));
  atas.position.y = 0.1;
  bawah.position.y = -0.08;
  grup.add(atas, bawah);
  grup.visible = false;
  return grup;
}

function buatIkan(warna) {
  const ikan = new THREE.Group();
  const badan = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 12), bahan(warna));
  badan.scale.set(1.45, 0.72, 0.45);

  const ekor = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.8, 4), bahan(warna));
  ekor.rotation.z = Math.PI / 2;
  ekor.rotation.y = Math.PI / 4;
  ekor.position.x = -0.95;
  ekor.scale.z = 0.28;

  const sirip = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.55, 4), bahan(warna));
  sirip.position.set(-0.05, 0.48, 0);
  sirip.scale.z = 0.25;

  const mata = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 8),
    bahan(0x14202b)
  );
  mata.position.set(0.58, 0.14, 0.24);

  ikan.add(badan, ekor, sirip, mata);
  ikan.visible = false;
  ikan.traverse((bagian) => {
    if (bagian.isMesh) bagian.castShadow = true;
  });
  return ikan;
}

function buatTandaSeru() {
  const kanvas = document.createElement("canvas");
  kanvas.width = 160;
  kanvas.height = 160;
  const konteks = kanvas.getContext("2d");
  const tekstur = new THREE.CanvasTexture(kanvas);
  const tanda = new THREE.Sprite(new THREE.SpriteMaterial({
    map: tekstur,
    transparent: true,
    depthTest: false
  }));
  tanda.scale.set(1.7, 1.7, 1);
  tanda.visible = false;
  tanda.renderOrder = 20;
  tanda.userData.aturWarna = (warna) => {
    konteks.clearRect(0, 0, 160, 160);
    konteks.font = "900 132px Arial, sans-serif";
    konteks.textAlign = "center";
    konteks.textBaseline = "middle";
    konteks.lineWidth = 22;
    konteks.strokeStyle = "#123047";
    konteks.strokeText("!", 80, 84);
    konteks.fillStyle = warna;
    konteks.fillText("!", 80, 84);
    tekstur.needsUpdate = true;
  };
  tanda.userData.aturWarna("#ff3b30");
  return tanda;
}

function pilihIkan(bonusLangka = 1) {
  const bobot = (ikan) => ikan.peluang * (ikan.rarity === "Common" ? 1 : bonusLangka);
  const total = DAFTAR_IKAN.reduce((jumlah, ikan) => jumlah + bobot(ikan), 0);
  let acak = Math.random() * total;
  for (const ikan of DAFTAR_IKAN) {
    acak -= bobot(ikan);
    if (acak <= 0) {
      const berat = ikan.berat[0] + Math.random() * (ikan.berat[1] - ikan.berat[0]);
      let acakMutasi = Math.random() * 100;
      let mutasi = DAFTAR_MUTASI[0];
      for (const calon of DAFTAR_MUTASI) {
        acakMutasi -= calon.peluang;
        if (acakMutasi <= 0) { mutasi = calon; break; }
      }
      const shiny = Math.random() < 0.05;
      const namaTampil = [shiny ? "Shiny" : "", mutasi.nama, ikan.nama].filter(Boolean).join(" ");
      return {
        ...ikan,
        beratHasil: berat,
        mutasi: mutasi.nama,
        shiny,
        namaTampil,
        pengaliNilai: mutasi.pengali * (shiny ? 2 : 1),
        warna: mutasi.warna || ikan.warna
      };
    }
  }
  return { ...DAFTAR_IKAN[0], beratHasil: 0.5, mutasi: "", shiny: false, namaTampil: DAFTAR_IKAN[0].nama, pengaliNilai: 1 };
}

export function buatSistemMemancing({ scene, karakter, status, tombolAksi, tombolAuto, meter, isiMeter, kartuIkan, tas }) {
  const { tanganKiri, tanganKanan, kakiKiri, kakiKanan } = karakter.userData.anggota;
  const tubuh = karakter.userData.tubuh;
  const joran = buatPedangVoid();
  tanganKanan.add(joran);
  const efekJudgement = buatEfekJudgementSword(scene);

  const pelampung = buatPelampung();
  scene.add(pelampung);

  const ikanVisual = buatIkan(0x69c24a);
  scene.add(ikanVisual);

  const tandaSeru = buatTandaSeru();
  scene.add(tandaSeru);

  // Senar 14 segmen silinder: terlihat di HP dan bisa melengkung seperti tali asli.
  const senar = new THREE.Group();
  const segmenSenar = [];
  for (let i = 0; i < 14; i++) {
    const segmen = new THREE.Group();
    const cahayaLuar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1, 8),
      new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    const intiCahaya = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 1, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    segmen.add(cahayaLuar, intiCahaya);
    segmenSenar.push(segmen);
    senar.add(segmen);
  }
  senar.visible = false;
  scene.add(senar);

  // Cipratan: cincin air + tetesan yang meledak keluar lalu jatuh.
  const cipratan = new THREE.Group();
  const cincinCipratan = new THREE.Mesh(
    new THREE.TorusGeometry(0.7, 0.07, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
  );
  cincinCipratan.rotation.x = Math.PI / 2;
  cipratan.add(cincinCipratan);
  const tetesan = [];
  for (let i = 0; i < 14; i++) {
    const tetes = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.95 })
    );
    tetes.userData.arah = new THREE.Vector3(Math.cos(i / 14 * Math.PI * 2), 0, Math.sin(i / 14 * Math.PI * 2));
    tetesan.push(tetes);
    cipratan.add(tetes);
  }
  cipratan.visible = false;
  scene.add(cipratan);
  let waktuCipratan = 99;
  function mulaiCipratan(posisi) {
    cipratan.position.set(posisi.x, -0.42, posisi.z);
    cipratan.visible = true;
    waktuCipratan = 0;
  }

  let keadaan = "siap"; // siap, mengisi, terbang, menunggu, menyambar, menarik, dapat
  let tenaga = 0;
  let arahTenaga = 1;
  let waktuKeadaan = 0;
  let waktuSambar = 0;
  let ikanTerpilih = null;
  const titikAwal = new THREE.Vector3();
  const titikTujuan = new THREE.Vector3();
  const titikIkanAwal = new THREE.Vector3();
  let ayunanJoran = 0;
  let autoAktif = false;
  let jedaAuto = 0;
  let progresTarik = 0;
  let klikTerakhir = 0;
  let poseTarik = 0;
  let poseLepas = 0;

  function ubahTombol(teks, kelas = "") {
    tombolAksi.textContent = teks;
    tombolAksi.className = `tombol-aksi ${kelas}`.trim();
  }

  function sembunyikanKartu() {
    kartuIkan.classList.remove("tampil");
  }

  function jadwalkanAuto(detik = 0.7) {
    if (autoAktif) jedaAuto = detik;
  }

  function arahAirTerdekat() {
    const { x, z } = karakter.position;
    if (x > 30.5 && z >= 3.4 && z <= 8.6) return Math.PI / 2; // ujung dermaga: ke kanan
    const jarak = [
      { arah: Math.PI / 2, sisa: 30 - x },
      { arah: -Math.PI / 2, sisa: x + 30 },
      { arah: 0, sisa: 18 - z },
      { arah: Math.PI, sisa: z + 18 }
    ];
    jarak.sort((a, b) => a.sisa - b.sisa);
    return jarak[0].arah;
  }

  function lemparOtomatis() {
    if (!autoAktif || keadaan !== "siap") return;
    sembunyikanKartu();
    karakter.rotation.y = arahAirTerdekat();
    keadaan = "mengisi";
    tenaga = 0.72;
    ubahTombol("🤖 Auto…", "menunggu");
    status.textContent = "Auto memancing: melempar kail…";
    lepasLemparan();
  }

  function aturAuto(aktif) {
    autoAktif = aktif;
    tombolAuto.textContent = aktif ? "AUTO ON" : "AUTO OFF";
    tombolAuto.classList.toggle("aktif", aktif);
    tombolAuto.setAttribute("aria-pressed", String(aktif));
    if (aktif) {
      status.textContent = "Auto memancing aktif.";
      jadwalkanAuto(0.35);
    } else {
      jedaAuto = 0;
      status.textContent = "Auto memancing mati.";
    }
  }

  function mulaiIsi() {
    if (keadaan === "menyambar") {
      tarikIkan();
      return;
    }
    if (keadaan !== "siap") return;
    sembunyikanKartu();
    joran.userData.halo.visible = true;
    keadaan = "mengisi";
    tenaga = 0;
    arahTenaga = 1;
    meter.classList.add("tampil");
    ubahTombol("🎣 Lepas!", "mengisi");
    status.textContent = "Tahan untuk mengisi tenaga lemparan…";
  }

  function lepasLemparan() {
    if (keadaan !== "mengisi") return;
    meter.classList.remove("tampil");

    const arah = new THREE.Vector3(
      Math.sin(karakter.rotation.y),
      0,
      Math.cos(karakter.rotation.y)
    );
    const jarak = 6 + tenaga * 8;
    titikAwal.copy(pelampung.position);
    joran.userData.ujung.getWorldPosition(titikAwal);
    titikTujuan.copy(karakter.position).addScaledVector(arah, jarak);
    titikTujuan.y = -0.42;

    // Efek rod: halo di ujung pedang + Judgement Sword di titik air tujuan.
    joran.userData.halo.visible = true;
    efekJudgement.mulai(titikTujuan);
    pelampung.position.copy(titikAwal);
    pelampung.visible = true;
    senar.visible = true;
    ikanVisual.visible = false;
    keadaan = "terbang";
    waktuKeadaan = 0;
    ayunanJoran = 1;
    ubahTombol("🎣 …", "menunggu");
    status.textContent = `Melempar kail sejauh ${jarak.toFixed(1)} meter…`;
  }

  function diAir(x, z) {
    const diPulau = x >= -32 && x <= 32 && z >= -20 && z <= 20;
    const diDermaga = x >= 26 && x <= 49 && z >= 2.8 && z <= 9.2;
    return !diPulau && !diDermaga;
  }

  function selesaiLemparan() {
    if (!diAir(titikTujuan.x, titikTujuan.z)) {
      keadaan = "siap";
      pelampung.visible = false;
      senar.visible = false;
      ubahTombol(autoAktif ? "🤖 Auto…" : "🎣 Lempar", autoAktif ? "menunggu" : "");
      status.textContent = autoAktif
        ? "Auto: kail di darat, mencoba arah air lagi…"
        : "Kail jatuh di darat. Hadapkan karakter ke air lalu coba lagi.";
      jadwalkanAuto(0.8);
      return;
    }

    mulaiCipratan(titikTujuan);
    keadaan = "menunggu";
    waktuKeadaan = 0;
    waktuSambar = (1.8 + Math.random() * 3.2) * (tas?.joranAktif().kecepatan || 1);
    ubahTombol("🎣 Menunggu…", "menunggu");
    status.textContent = "Pelampung di air. Tunggu ikan menyambar…";
  }

  function tarikIkan() {
    if (keadaan !== "menyambar") return;
    keadaan = "menarik";
    waktuKeadaan = 0;
    progresTarik = 0.28;
    ayunanJoran = 1;
    tandaSeru.visible = false;
    titikIkanAwal.copy(pelampung.position);
    ikanVisual.visible = true;
    ikanVisual.position.copy(titikIkanAwal);
    pelampung.visible = false;
    meter.classList.add("tampil");
    isiMeter.style.width = `${Math.round(progresTarik * 100)}%`;
    ubahTombol("👆 Klik!", "menarik");
    status.textContent = "Kena! Klik di mana pun berkali-kali untuk menarik ikan!";
  }

  function klikTarik() {
    const sekarang = performance.now();
    if (sekarang - klikTerakhir < 70) return;
    klikTerakhir = sekarang;
    if (keadaan === "menyambar") {
      tarikIkan();
    } else if (keadaan === "menarik") {
      const kekuatan = ikanTerpilih?.rarity === "Legendary" ? 0.09
        : ikanTerpilih?.rarity === "Epic" ? 0.11
        : ikanTerpilih?.rarity === "Rare" ? 0.14 : 0.17;
      poseTarik = 1;
      progresTarik = Math.min(1, progresTarik + kekuatan * (tas?.joranAktif().tarik || 1));
      ayunanJoran = Math.max(ayunanJoran, 0.65);
      isiMeter.style.width = `${Math.round(progresTarik * 100)}%`;
      if (progresTarik >= 1) ikanDidapat();
    }
  }

  function ikanLepas() {
    poseLepas = 1;
    keadaan = "siap";
    pelampung.visible = false;
    ikanVisual.visible = false;
    senar.visible = false;
    tandaSeru.visible = false;
    meter.classList.remove("tampil");
    ubahTombol(autoAktif ? "🤖 Auto…" : "🎣 Lempar", autoAktif ? "menunggu" : "");
    status.textContent = autoAktif
      ? "Auto: ikan lepas, melempar lagi…"
      : "Ikan lepas! Saat tanda ! muncul, klik di mana pun lalu klik berkali-kali.";
    jadwalkanAuto(0.8);
  }

  function ikanDidapat() {
    keadaan = "dapat";
    waktuKeadaan = 0;
    senar.visible = false;
    tandaSeru.visible = false;
    meter.classList.remove("tampil");
    ubahTombol(autoAktif ? "🤖 Auto…" : "🎣 Lempar Lagi", autoAktif ? "menunggu" : "");
    mulaiCipratan(ikanVisual.position);
    const nilai = tas ? tas.catatIkan(ikanTerpilih, ikanTerpilih.beratHasil) : 0;
    status.textContent = `Dapat ${ikanTerpilih.namaTampil}! Masuk Bag, nilai ${nilai} koin.`;
    kartuIkan.innerHTML =
      `<strong>🐟 ${ikanTerpilih.namaTampil}</strong>` +
      `<span>${ikanTerpilih.rarity} • ${ikanTerpilih.beratHasil.toFixed(2)} kg • ${nilai} 🪙</span>`;
    kartuIkan.classList.add("tampil");
  }

  tombolAuto.addEventListener("click", (event) => {
    event.preventDefault();
    aturAuto(!autoAktif);
  });

  window.addEventListener("pointerdown", () => {
    if (keadaan === "menyambar" || keadaan === "menarik") klikTarik();
  }, true);

  tombolAksi.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    tombolAksi.setPointerCapture?.(event.pointerId);
    mulaiIsi();
  });
  tombolAksi.addEventListener("pointerup", (event) => {
    event.preventDefault();
    lepasLemparan();
  });
  tombolAksi.addEventListener("pointercancel", lepasLemparan);

  window.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.code === "KeyF") {
      event.preventDefault();
      if (keadaan === "menyambar" || keadaan === "menarik") klikTarik();
      else if (!event.repeat) mulaiIsi();
    }
  });
  window.addEventListener("keyup", (event) => {
    if (event.code === "Space" || event.code === "KeyF") {
      event.preventDefault();
      lepasLemparan();
    }
  });

  function perbaruiSenar(tujuan) {
    const ujung = new THREE.Vector3();
    joran.userData.ujung.getWorldPosition(ujung);
    const tengah = ujung.clone().lerp(tujuan, 0.5);
    // Terbang: tali melengkung ke atas. Menunggu: kendur turun. Menarik: tegang lurus.
    if (keadaan === "terbang") tengah.y += 1.5;
    else if (keadaan === "menunggu" || keadaan === "menyambar") tengah.y -= 0.85;
    else if (keadaan === "menarik") tengah.y += 0.25;
    const titik = [];
    for (let i = 0; i <= segmenSenar.length; i++) {
      const t = i / segmenSenar.length;
      const a = ujung.clone().lerp(tengah, t);
      const b = tengah.clone().lerp(tujuan, t);
      titik.push(a.lerp(b, t));
    }
    segmenSenar.forEach((segmen, i) => {
      const arah = titik[i + 1].clone().sub(titik[i]);
      const panjang = Math.max(0.001, arah.length());
      segmen.position.copy(titik[i]).addScaledVector(arah, 0.5);
      segmen.scale.set(1, panjang, 1);
      segmen.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), arah.normalize());
    });
  }

  function update(delta, waktu) {
    efekJudgement.update(delta);
    if (joran.userData.halo.visible) {
      joran.userData.halo.rotation.z += delta * 6;
      if (keadaan !== "mengisi" && keadaan !== "terbang") joran.userData.halo.visible = false;
    }
    waktuKeadaan += delta;

    if (autoAktif) {
      if (keadaan === "siap" && jedaAuto > 0) {
        jedaAuto -= delta;
        if (jedaAuto <= 0) lemparOtomatis();
      } else if (keadaan === "menyambar" && waktuKeadaan > 0.75) {
        klikTarik();
      } else if (keadaan === "menarik" && waktuKeadaan > 0.25) {
        klikTarik();
        waktuKeadaan = 0;
      }
    }

    // Pose meniru orang memancing: ancang-ancang, lempar, tunggu, sambar, tarik, rayakan.
    ayunanJoran = Math.max(0, ayunanJoran - delta * 2.2);
    poseTarik = Math.max(0, poseTarik - delta * 3.2);
    poseLepas = Math.max(0, poseLepas - delta * 1.8);
    let target = null;
    if (keadaan === "mengisi") {
      target = { tubuhX: -0.1 - tenaga * 0.18, tubuhY: -0.3 * tenaga, tubuhTurun: tenaga * 0.12,
        tanganKanan: -2.35 - tenaga * 0.45, tanganKiri: 0.35 + tenaga * 0.35, tanganKananZ: -0.18, tanganKiriZ: 0.15, tubuhZ: 0.05, joran: 0.25 - tenaga * 0.15, lengkung: -0.15 - tenaga * 0.25 };
    } else if (keadaan === "terbang") {
      const ayun = Math.sin(Math.min(1, waktuKeadaan / 0.45) * Math.PI);
      target = { tubuhX: 0.34 * ayun, tubuhY: 0.28 * ayun, tubuhTurun: 0.05,
        tanganKanan: -1.85 * ayun - 0.35, tanganKiri: -1.25 * ayun - 0.25, tanganKananZ: 0.1, tanganKiriZ: -0.1, tubuhZ: -0.04 * ayun, joran: 0.95 + ayun * 0.75, lengkung: ayun * 0.55 };
    } else if (keadaan === "menunggu") {
      const goyang = Math.sin(waktu * 1.7) * 0.045;
      // Menunggu seperti GIF kedua: dua tangan di depan memegang joran,
      // badan bergoyang pelan memindahkan berat badan.
      target = { tubuhX: 0.06 + goyang, tubuhY: goyang * 0.7, tubuhTurun: Math.abs(goyang) * 0.35, tubuhZ: goyang * 0.9,
        tanganKanan: -0.78 + goyang, tanganKiri: -0.62 - goyang,
        tanganKananZ: 0.28, tanganKiriZ: -0.28, joran: 0.95 + goyang, lengkung: 0.08 + goyang };
    } else if (keadaan === "menyambar") {
      target = { tubuhX: -0.2, tubuhY: 0, tubuhTurun: 0.1,
        tanganKanan: -0.35, tanganKiri: -0.3, tanganKananZ: 0.2, tanganKiriZ: -0.2, tubuhZ: 0.06, joran: 1.28, lengkung: 0.6 };
    } else if (keadaan === "menarik") {
      const tarik = Math.sin(poseTarik * Math.PI);
      const goyang = Math.sin(waktu * 7) * 0.05;
      target = { tubuhX: -0.08 - tarik * 0.24 + goyang, tubuhY: goyang, tubuhTurun: 0.12,
        tanganKanan: -0.95 + tarik * 0.65, tanganKiri: -0.8 + tarik * 0.5,
        tanganKananZ: 0.25, tanganKiriZ: -0.25, tubuhZ: goyang * 1.4,
        joran: 1.05 - tarik * 0.4, lengkung: 0.45 + tarik * 0.35 };
    } else if (keadaan === "dapat") {
      const lompat = Math.abs(Math.sin(waktu * 5.5)) * 0.16;
      target = { tubuhX: -0.06, tubuhY: 0, tubuhTurun: -lompat,
        tanganKanan: -2.75, tanganKiri: -2.45, tanganKananZ: -0.45, tanganKiriZ: 0.45, tubuhZ: 0, joran: 0.35, lengkung: -0.15 };
    } else if (poseLepas > 0) {
      const kaget = Math.sin(poseLepas * Math.PI);
      target = { tubuhX: 0.22 * kaget, tubuhY: 0, tubuhTurun: 0.06 * kaget,
        tanganKanan: -0.25, tanganKiri: -0.2, tanganKananZ: -0.3, tanganKiriZ: 0.3, tubuhZ: 0.08 * kaget, joran: 0.8, lengkung: 0 };
    }
    if (target) {
      const k = Math.min(1, delta * 11);
      tubuh.rotation.x += (target.tubuhX - tubuh.rotation.x) * k;
      tubuh.rotation.y += (target.tubuhY - tubuh.rotation.y) * k;
      tubuh.position.y += ((1.05 - target.tubuhTurun) - tubuh.position.y) * k;
      tanganKanan.rotation.x += (target.tanganKanan - tanganKanan.rotation.x) * k;
      tanganKiri.rotation.x += (target.tanganKiri - tanganKiri.rotation.x) * k;
      tanganKanan.rotation.z += ((target.tanganKananZ || 0) - tanganKanan.rotation.z) * k;
      tanganKiri.rotation.z += ((target.tanganKiriZ || 0) - tanganKiri.rotation.z) * k;
      tubuh.rotation.z += ((target.tubuhZ || 0) - tubuh.rotation.z) * k;
      joran.rotation.x += (target.joran - joran.rotation.x) * k;
      joran.userData.segmenUjung.rotation.x += (target.lengkung - joran.userData.segmenUjung.rotation.x) * k;
      // Kuda-kuda: satu kaki di depan, satu di belakang menahan tarikan.
      kakiKiri.rotation.x += (-0.3 - kakiKiri.rotation.x) * k;
      kakiKanan.rotation.x += (0.34 - kakiKanan.rotation.x) * k;
    } else {
      const k = Math.min(1, delta * 8);
      tubuh.rotation.x += (0 - tubuh.rotation.x) * k;
      tubuh.rotation.y += (0 - tubuh.rotation.y) * k;
      tubuh.position.y += (1.05 - tubuh.position.y) * k;
      joran.rotation.x += (0.95 - joran.rotation.x) * k;
      joran.userData.segmenUjung.rotation.x += (0 - joran.userData.segmenUjung.rotation.x) * k;
    }

    if (waktuCipratan < 0.75) {
      waktuCipratan += delta;
      const t = Math.min(1, waktuCipratan / 0.75);
      cincinCipratan.scale.setScalar(0.6 + t * 2.4);
      cincinCipratan.material.opacity = 0.85 * (1 - t);
      for (const tetes of tetesan) {
        tetes.position.copy(tetes.userData.arah).multiplyScalar(0.35 + t * 1.15);
        tetes.position.y = Math.sin(t * Math.PI) * 1.05;
        tetes.material.opacity = 0.95 * (1 - t);
      }
      if (t >= 1) cipratan.visible = false;
    }

    if (keadaan === "mengisi") {
      tenaga += arahTenaga * delta * 0.85;
      if (tenaga >= 1) {
        tenaga = 1;
        arahTenaga = -1;
      } else if (tenaga <= 0) {
        tenaga = 0;
        arahTenaga = 1;
      }
      isiMeter.style.width = `${Math.round(tenaga * 100)}%`;
    }

    if (keadaan === "terbang") {
      const t = Math.min(1, waktuKeadaan / 0.75);
      pelampung.position.lerpVectors(titikAwal, titikTujuan, t);
      pelampung.position.y += Math.sin(t * Math.PI) * 2.6;
      perbaruiSenar(pelampung.position);
      if (t >= 1) selesaiLemparan();
    } else if (keadaan === "menunggu") {
      pelampung.position.y = -0.42 + Math.sin(waktu * 2.4) * 0.07;
      perbaruiSenar(pelampung.position);
      if (waktuKeadaan >= waktuSambar) {
        ikanTerpilih = pilihIkan(tas?.joranAktif().langka || 1);
        ikanVisual.traverse((bagian) => {
          if (bagian.isMesh && bagian.material.color.getHex() !== 0x14202b) {
            bagian.material = bahan(ikanTerpilih.warna);
          }
        });
        keadaan = "menyambar";
        waktuKeadaan = 0;
        mulaiCipratan(pelampung.position);
        tandaSeru.userData.aturWarna(ikanTerpilih.warnaTanda);
        tandaSeru.visible = true;
        ubahTombol("❗ Tarik!", "menyambar");
        status.textContent = "Ikan menyambar! Klik di mana pun sekarang!";
      }
    } else if (keadaan === "menyambar") {
      pelampung.position.y = -0.62 + Math.sin(waktu * 18) * 0.08;
      tandaSeru.position.copy(karakter.position).add(new THREE.Vector3(0, 5.75 + Math.abs(Math.sin(waktu * 7)) * 0.4, 0));
      const skalaTanda = 2.15 + Math.sin(waktu * 10) * 0.22;
      tandaSeru.scale.set(skalaTanda, skalaTanda, 1);
      perbaruiSenar(pelampung.position);
      if (waktuKeadaan > 3.2) ikanLepas();
    } else if (keadaan === "menarik") {
      progresTarik -= delta * 0.085;
      isiMeter.style.width = `${Math.max(0, Math.round(progresTarik * 100))}%`;
      const t = Math.max(0, Math.min(1, progresTarik));
      const tujuan = karakter.position.clone().add(new THREE.Vector3(0, 2.5, 0));
      ikanVisual.position.lerpVectors(titikIkanAwal, tujuan, t);
      ikanVisual.position.y += Math.sin(t * Math.PI) * 2.2;
      ikanVisual.rotation.z = Math.sin(waktu * 16) * 0.45;
      ikanVisual.rotation.y = -karakter.rotation.y;
      perbaruiSenar(ikanVisual.position);
      if (progresTarik >= 0.995) ikanDidapat();
      else if (progresTarik <= 0) ikanLepas();
    } else if (keadaan === "dapat") {
      ikanVisual.position.copy(karakter.position).add(new THREE.Vector3(0, 2.7 + Math.sin(waktu * 3) * 0.12, 0));
      ikanVisual.rotation.z = Math.sin(waktu * 8) * 0.25;
      if (waktuKeadaan > 3.2) {
        ikanVisual.visible = false;
        keadaan = "siap";
        ubahTombol(autoAktif ? "🤖 Auto…" : "🎣 Lempar", autoAktif ? "menunggu" : "");
        status.textContent = autoAktif
          ? "Auto: ikan didapat, melempar lagi…"
          : "Tahan tombol Lempar untuk memancing lagi.";
        jadwalkanAuto(0.7);
      }
    }
  }

  return {
    update,
    sedangMemancing: () => keadaan !== "siap"
  };
}
