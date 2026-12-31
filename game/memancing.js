import * as THREE from "three";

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
    new THREE.CylinderGeometry(0.035, 0.075, 3.6, 10),
    bahan(0x2f6f5e)
  );
  batang.position.y = 2.45;

  const gulungan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.16, 16),
    bahan(0xd94f4f)
  );
  gulungan.rotation.z = Math.PI / 2;
  gulungan.position.set(0.18, 0.85, 0);

  const ujung = new THREE.Object3D();
  ujung.name = "UjungJoran";
  ujung.position.y = 4.28;

  joran.add(gagang, batang, gulungan, ujung);
  joran.position.set(0, -1.45, 0.18);
  joran.rotation.x = 0.95;
  joran.userData.ujung = ujung;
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
  const tanganKanan = karakter.userData.anggota.tanganKanan;
  const joran = buatJoran();
  tanganKanan.add(joran);

  const pelampung = buatPelampung();
  scene.add(pelampung);

  const ikanVisual = buatIkan(0x69c24a);
  scene.add(ikanVisual);

  const tandaSeru = buatTandaSeru();
  scene.add(tandaSeru);

  // Senar dibuat sebagai silinder tipis, bukan garis 1 piksel, supaya tetap
  // terlihat di HP saat membentang di atas air/langit biru.
  const senar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 1, 8),
    new THREE.MeshBasicMaterial({ color: 0x123047 })
  );
  senar.visible = false;
  scene.add(senar);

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
      progresTarik = Math.min(1, progresTarik + kekuatan * (tas?.joranAktif().tarik || 1));
      ayunanJoran = Math.max(ayunanJoran, 0.65);
      isiMeter.style.width = `${Math.round(progresTarik * 100)}%`;
      if (progresTarik >= 1) ikanDidapat();
    }
  }

  function ikanLepas() {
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
    const arah = tujuan.clone().sub(ujung);
    const panjang = Math.max(0.001, arah.length());
    senar.position.copy(ujung).addScaledVector(arah, 0.5);
    senar.scale.set(1, panjang, 1);
    senar.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      arah.normalize()
    );
  }

  function update(delta, waktu) {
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

    if (ayunanJoran > 0) {
      ayunanJoran = Math.max(0, ayunanJoran - delta * 2.4);
      const ayun = Math.sin(ayunanJoran * Math.PI);
      tanganKanan.rotation.x = -ayun * 1.15;
      joran.rotation.x = 0.95 + ayun * 0.55;
    } else if (keadaan !== "siap") {
      tanganKanan.rotation.x += (-0.55 - tanganKanan.rotation.x) * Math.min(1, delta * 8);
      joran.rotation.x += (0.95 - joran.rotation.x) * Math.min(1, delta * 8);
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
