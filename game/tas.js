import { DAFTAR_IKAN } from "./memancing.js";

const KUNCI_SIMPAN = "memancing-save-v1";

const DAFTAR_JORAN = [
  { id: "kayu", nama: "Joran Kayu", harga: 0, kecepatan: 1, langka: 1, tarik: 1, keterangan: "Joran awal." },
  { id: "bambu", nama: "Joran Bambu", harga: 50, kecepatan: 0.85, langka: 1.3, tarik: 1.15, keterangan: "Ikan lebih cepat menyambar." },
  { id: "karbon", nama: "Joran Karbon", harga: 150, kecepatan: 0.7, langka: 1.8, tarik: 1.3, keterangan: "Peluang ikan langka naik." },
  { id: "emas", nama: "Joran Emas", harga: 400, kecepatan: 0.55, langka: 2.6, tarik: 1.5, keterangan: "Joran terbaik saat ini." }
];

const DAFTAR_QUEST = [
  { id: "tangkap3", nama: "Pemancing Pemula", tugas: "Tangkap 3 ikan", target: 3, hadiah: 30, progres: (s) => s.statistik.tangkap },
  { id: "rare1", nama: "Ikan Berkilau", tugas: "Tangkap 1 ikan Rare atau lebih langka", target: 1, hadiah: 75, progres: (s) => s.statistik.rare },
  { id: "jual100", nama: "Pedagang Ikan", tugas: "Dapat 100 koin dari Sell Fish", target: 100, hadiah: 50, progres: (s) => s.statistik.koinJual },
  { id: "tangkap10", nama: "Nelayan Pulau", tugas: "Tangkap 10 ikan", target: 10, hadiah: 120, progres: (s) => s.statistik.tangkap }
];

const HARGA_RARITY = { Common: 10, Uncommon: 20, Rare: 35, Epic: 90, Legendary: 250, Mythic: 800, Secret: 2500 };
const XP_RARITY = { Common: 8, Uncommon: 14, Rare: 25, Epic: 45, Legendary: 90, Mythic: 200, Secret: 500 };

function keadaanAwal() {
  return {
    koin: 0,
    ikan: [],
    joranDimiliki: ["kayu"],
    joranDipakai: "kayu",
    questSelesai: [],
    level: 1,
    xp: 0,
    indexIkan: [],
    statistik: { tangkap: 0, rare: 0, koinJual: 0 }
  };
}

export function buatSistemTas({ status }) {
  let simpan = keadaanAwal();
  try {
    const mentah = localStorage.getItem(KUNCI_SIMPAN);
    if (mentah) simpan = { ...keadaanAwal(), ...JSON.parse(mentah) };
  } catch { /* penyimpanan tidak tersedia */ }

  const panel = document.querySelector("#panel-sistem");
  const judul = document.querySelector("#judul-panel");
  const isi = document.querySelector("#isi-panel");
  const labelKoin = document.querySelector("#jumlah-koin");
  const labelBag = document.querySelector("#jumlah-bag");
  const labelLevel = document.querySelector("#jumlah-level");
  let mode = "bag";

  function simpanKeadaan() {
    try { localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(simpan)); } catch { /* abaikan */ }
    labelKoin.textContent = simpan.koin;
    labelBag.textContent = simpan.ikan.length ? `(${simpan.ikan.length})` : "";
    if (labelLevel) labelLevel.textContent = simpan.level;
  }

  function joranAktif() {
    return DAFTAR_JORAN.find((j) => j.id === simpan.joranDipakai) || DAFTAR_JORAN[0];
  }

  function totalNilaiBag() {
    return simpan.ikan.reduce((jumlah, ikan) => jumlah + ikan.nilai, 0);
  }

  function renderBag() {
    judul.textContent = "🎒 Bag";
    if (!simpan.ikan.length) {
      isi.innerHTML = `<p class="panel-kosong">Bag masih kosong. Tangkap ikan dulu, nanti ikannya masuk ke sini.</p>
        <p>⭐ Level <strong>${simpan.level}</strong> • XP ${simpan.xp}/${simpan.level * 50}<br>🪙 Koin: <strong>${simpan.koin}</strong> • Joran: <strong>${joranAktif().nama}</strong></p>`;
      return;
    }
    const grup = new Map();
    for (const ikan of simpan.ikan) {
      const kunci = `${ikan.nama}|${ikan.rarity}`;
      const g = grup.get(kunci) || { ...ikan, jumlah: 0, beratTotal: 0, nilaiTotal: 0 };
      g.jumlah++; g.beratTotal += ikan.berat; g.nilaiTotal += ikan.nilai;
      grup.set(kunci, g);
    }
    isi.innerHTML = `
      <p>⭐ Level <strong>${simpan.level}</strong> • XP ${simpan.xp}/${simpan.level * 50}<br>🪙 Koin: <strong>${simpan.koin}</strong> • Joran: <strong>${joranAktif().nama}</strong></p>
      ${[...grup.values()].map((g) => `
        <div class="baris-sistem"><span>🐟 <strong>${g.nama}</strong><br><small>${g.rarity} • ${g.jumlah} ekor • ${g.beratTotal.toFixed(2)} kg</small></span>
        <strong>${g.nilaiTotal} 🪙</strong></div>`).join("")}
      <button class="tombol-sistem utama" data-aksi="jual-semua">Sell Fish — jual semua (${totalNilaiBag()} 🪙)</button>`;
  }

  function renderShop() {
    judul.textContent = "🛒 Shop";
    isi.innerHTML = `
      <p>🪙 Koin: <strong>${simpan.koin}</strong></p>
      <div class="baris-sistem"><span>🐟 <strong>Sell Fish</strong><br><small>${simpan.ikan.length} ikan di Bag</small></span>
      <button class="tombol-sistem" data-aksi="jual-semua" ${simpan.ikan.length ? "" : "disabled"}>Jual ${totalNilaiBag()} 🪙</button></div>
      ${DAFTAR_JORAN.map((j) => {
        const dimiliki = simpan.joranDimiliki.includes(j.id);
        const dipakai = simpan.joranDipakai === j.id;
        return `<div class="baris-sistem"><span>🎣 <strong>${j.nama}</strong><br><small>${j.keterangan}</small></span>
          <button class="tombol-sistem" data-aksi="joran" data-id="${j.id}" ${dipakai ? "disabled" : ""}>
          ${dipakai ? "Dipakai" : dimiliki ? "Pakai" : `Beli ${j.harga} 🪙`}</button></div>`;
      }).join("")}`;
  }

  function renderQuest() {
    judul.textContent = "📜 Quest";
    isi.innerHTML = DAFTAR_QUEST.map((q) => {
      const progres = Math.min(q.target, q.progres(simpan));
      const selesai = simpan.questSelesai.includes(q.id);
      const bisaKlaim = !selesai && progres >= q.target;
      return `<div class="baris-sistem quest"><span><strong>${q.nama}</strong><br><small>${q.tugas} • ${progres}/${q.target} • hadiah ${q.hadiah} 🪙</small>
        <span class="bar-quest"><span style="width:${Math.round(progres / q.target * 100)}%"></span></span></span>
        <button class="tombol-sistem" data-aksi="klaim" data-id="${q.id}" ${bisaKlaim ? "" : "disabled"}>${selesai ? "Selesai" : "Klaim"}</button></div>`;
    }).join("");
  }

  function renderIndex() {
    judul.textContent = "📖 Fish Index";
    const ditemukan = new Set(simpan.indexIkan || []);
    isi.innerHTML = `<p>Terkumpul <strong>${ditemukan.size}/${DAFTAR_IKAN.length}</strong> jenis ikan.</p>` +
      DAFTAR_IKAN.map((ikan) => {
        const ada = ditemukan.has(ikan.nama);
        return `<div class="baris-sistem"><span>${ada ? "🐟" : "❓"} <strong>${ada ? ikan.nama : "???"}</strong><br><small>${ikan.rarity}</small></span><strong>${ada ? "Ditemukan" : "Belum"}</strong></div>`;
      }).join("");
  }

  function render() {
    if (mode === "shop") renderShop();
    else if (mode === "quest") renderQuest();
    else if (mode === "index") renderIndex();
    else renderBag();
  }

  function buka(modeBaru) {
    mode = modeBaru;
    panel.hidden = false;
    render();
  }

  document.querySelectorAll("[data-panel]").forEach((tombol) => {
    tombol.addEventListener("click", () => buka(tombol.dataset.panel));
  });
  document.querySelector("#tutup-panel").addEventListener("click", () => { panel.hidden = true; });

  isi.addEventListener("click", (event) => {
    const tombol = event.target.closest("[data-aksi]");
    if (!tombol || tombol.disabled) return;
    if (tombol.dataset.aksi === "jual-semua") {
      const nilai = totalNilaiBag();
      if (!nilai) return;
      simpan.koin += nilai;
      simpan.statistik.koinJual += nilai;
      simpan.ikan = [];
      status.textContent = `Sell Fish berhasil: +${nilai} koin.`;
    } else if (tombol.dataset.aksi === "joran") {
      const joran = DAFTAR_JORAN.find((j) => j.id === tombol.dataset.id);
      if (!simpan.joranDimiliki.includes(joran.id)) {
        if (simpan.koin < joran.harga) {
          status.textContent = `Koin belum cukup untuk ${joran.nama}. Butuh ${joran.harga} koin.`;
          return;
        }
        simpan.koin -= joran.harga;
        simpan.joranDimiliki.push(joran.id);
      }
      simpan.joranDipakai = joran.id;
      status.textContent = `${joran.nama} sekarang dipakai.`;
    } else if (tombol.dataset.aksi === "klaim") {
      const quest = DAFTAR_QUEST.find((q) => q.id === tombol.dataset.id);
      if (!quest || simpan.questSelesai.includes(quest.id) || quest.progres(simpan) < quest.target) return;
      simpan.questSelesai.push(quest.id);
      simpan.koin += quest.hadiah;
      status.textContent = `Quest ${quest.nama} selesai: +${quest.hadiah} koin.`;
    }
    simpanKeadaan();
    render();
  });

  function catatIkan(ikan, berat) {
    const nilai = Math.max(1, Math.round((HARGA_RARITY[ikan.rarity] || 10) * berat * (ikan.pengaliNilai || 1)));
    simpan.ikan.push({ nama: ikan.namaTampil || ikan.nama, rarity: ikan.rarity, berat, nilai });
    simpan.statistik.tangkap++;
    if (ikan.rarity !== "Common") simpan.statistik.rare++;
    if (!simpan.indexIkan) simpan.indexIkan = [];
    if (!simpan.indexIkan.includes(ikan.nama)) simpan.indexIkan.push(ikan.nama);
    simpan.xp = (simpan.xp || 0) + (XP_RARITY[ikan.rarity] || 8);
    while (simpan.xp >= simpan.level * 50) {
      simpan.xp -= simpan.level * 50;
      simpan.level++;
      simpan.koin += 25;
      status.textContent = `Naik Level ${simpan.level}! Bonus 25 koin.`;
    }
    simpanKeadaan();
    if (!panel.hidden) render();
    return nilai;
  }

  simpanKeadaan();
  return { catatIkan, joranAktif };
}
