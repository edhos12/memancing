import * as THREE from "three";

const DAFTAR_IKAN = [
  { nama: "Ikan Daun", rarity: "Common", warna: 0x69c24a, berat: [0.2, 1.2], peluang: 45 },
  { nama: "Ikan Pasir", rarity: "Common", warna: 0xe8c96a, berat: [0.3, 1.8], peluang: 30 },
  { nama: "Ikan Karang Biru", rarity: "Rare", warna: 0x2f9be8, berat: [0.8, 3.5], peluang: 15 },
  { nama: "Ikan Senja", rarity: "Epic", warna: 0xff7a45, berat: [1.5, 6], peluang: 7 },
  { nama: "Ikan Mahkota Emas", rarity: "Legendary", warna: 0xffc928, berat: [3, 12], peluang: 3 }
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
  joran.rotation.x = -0.72;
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

function pilihIkan() {
  const total = DAFTAR_IKAN.reduce((jumlah, ikan) => jumlah + ikan.peluang, 0);
  let acak = Math.random() * total;
  for (const ikan of DAFTAR_IKAN) {
    acak -= ikan.peluang;
    if (acak <= 0) {
      const berat = ikan.berat[0] + Math.random() * (ikan.berat[1] - ikan.berat[0]);
      return { ...ikan, beratHasil: berat };
    }
  }
  return { ...DAFTAR_IKAN[0], beratHasil: 0.5 };
}

export function buatSistemMemancing({ scene, karakter, status, tombolAksi, meter, isiMeter, kartuIkan }) {
  const tanganKanan = karakter.userData.anggota.tanganKanan;
  const joran = buatJoran();
  tanganKanan.add(joran);

  const pelampung = buatPelampung();
  scene.add(pelampung);

  const ikanVisual = buatIkan(0x69c24a);
  scene.add(ikanVisual);

  const geometriSenar = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    new THREE.Vector3()
  ]);
  const senar = new THREE.Line(
    geometriSenar,
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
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

  function ubahTombol(teks, kelas = "") {
    tombolAksi.textContent = teks;
    tombolAksi.className = `tombol-aksi ${kelas}`.trim();
  }

  function sembunyikanKartu() {
    kartuIkan.classList.remove("tampil");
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
    const diPulau = x >= -15 && x <= 15 && z >= -10 && z <= 10;
    const diDermaga = x >= 8.8 && x <= 24 && z >= 0.8 && z <= 6.2;
    return !diPulau && !diDermaga;
  }

  function selesaiLemparan() {
    if (!diAir(titikTujuan.x, titikTujuan.z)) {
      keadaan = "siap";
      pelampung.visible = false;
      senar.visible = false;
      ubahTombol("🎣 Lempar");
      status.textContent = "Kail jatuh di darat. Hadapkan karakter ke air lalu coba lagi.";
      return;
    }

    keadaan = "menunggu";
    waktuKeadaan = 0;
    waktuSambar = 1.8 + Math.random() * 3.2;
    ubahTombol("🎣 Menunggu…", "menunggu");
    status.textContent = "Pelampung di air. Tunggu ikan menyambar…";
  }

  function tarikIkan() {
    if (keadaan !== "menyambar") return;
    keadaan = "menarik";
    waktuKeadaan = 0;
    ayunanJoran = 1;
    titikIkanAwal.copy(pelampung.position);
    ikanVisual.visible = true;
    ikanVisual.position.copy(titikIkanAwal);
    pelampung.visible = false;
    ubahTombol("🐟 Menarik!", "menarik");
    status.textContent = "Kena! Menarik ikan…";
  }

  function ikanLepas() {
    keadaan = "siap";
    pelampung.visible = false;
    senar.visible = false;
    ubahTombol("🎣 Lempar");
    status.textContent = "Ikan lepas! Tekan Tarik saat tombol berubah jadi “Tarik!”.";
  }

  function ikanDidapat() {
    keadaan = "dapat";
    waktuKeadaan = 0;
    senar.visible = false;
    ubahTombol("🎣 Lempar Lagi");
    status.textContent = `Dapat ${ikanTerpilih.nama}!`;
    kartuIkan.innerHTML =
      `<strong>🐟 ${ikanTerpilih.nama}</strong>` +
      `<span>${ikanTerpilih.rarity} • ${ikanTerpilih.beratHasil.toFixed(2)} kg</span>`;
    kartuIkan.classList.add("tampil");
  }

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
    if ((event.code === "Space" || event.code === "KeyF") && !event.repeat) {
      event.preventDefault();
      mulaiIsi();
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
    const posisi = geometriSenar.attributes.position;
    posisi.setXYZ(0, ujung.x, ujung.y, ujung.z);
    posisi.setXYZ(1, tujuan.x, tujuan.y, tujuan.z);
    posisi.needsUpdate = true;
  }

  function update(delta, waktu) {
    waktuKeadaan += delta;

    if (ayunanJoran > 0) {
      ayunanJoran = Math.max(0, ayunanJoran - delta * 2.4);
      const ayun = Math.sin(ayunanJoran * Math.PI);
      tanganKanan.rotation.x = -ayun * 1.15;
      joran.rotation.x = -0.72 - ayun * 0.55;
    } else if (keadaan !== "siap") {
      tanganKanan.rotation.x += (-0.55 - tanganKanan.rotation.x) * Math.min(1, delta * 8);
      joran.rotation.x += (-0.72 - joran.rotation.x) * Math.min(1, delta * 8);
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
        ikanTerpilih = pilihIkan();
        ikanVisual.traverse((bagian) => {
          if (bagian.isMesh && bagian.material.color.getHex() !== 0x14202b) {
            bagian.material = bahan(ikanTerpilih.warna);
          }
        });
        keadaan = "menyambar";
        waktuKeadaan = 0;
        ubahTombol("❗ Tarik!", "menyambar");
        status.textContent = "Ikan menyambar! Cepat tekan Tarik!";
      }
    } else if (keadaan === "menyambar") {
      pelampung.position.y = -0.62 + Math.sin(waktu * 18) * 0.08;
      perbaruiSenar(pelampung.position);
      if (waktuKeadaan > 2.4) ikanLepas();
    } else if (keadaan === "menarik") {
      const t = Math.min(1, waktuKeadaan / 0.9);
      const tujuan = karakter.position.clone().add(new THREE.Vector3(0, 2.5, 0));
      ikanVisual.position.lerpVectors(titikIkanAwal, tujuan, t);
      ikanVisual.position.y += Math.sin(t * Math.PI) * 2.2;
      ikanVisual.rotation.z = Math.sin(waktu * 16) * 0.45;
      ikanVisual.rotation.y = -karakter.rotation.y;
      perbaruiSenar(ikanVisual.position);
      if (t >= 1) ikanDidapat();
    } else if (keadaan === "dapat") {
      ikanVisual.position.copy(karakter.position).add(new THREE.Vector3(0, 2.7 + Math.sin(waktu * 3) * 0.12, 0));
      ikanVisual.rotation.z = Math.sin(waktu * 8) * 0.25;
      if (waktuKeadaan > 3.2) {
        ikanVisual.visible = false;
        keadaan = "siap";
        ubahTombol("🎣 Lempar");
        status.textContent = "Tahan tombol Lempar untuk memancing lagi.";
      }
    }
  }

  return {
    update,
    sedangMemancing: () => keadaan !== "siap"
  };
}
