export function buatAnalog(lingkaran, tongkat) {
  let penunjukAktif = null;
  let nilaiX = 0;
  let nilaiY = 0;

  function perbarui(event) {
    const kotak = lingkaran.getBoundingClientRect();
    const tengahX = kotak.left + kotak.width / 2;
    const tengahY = kotak.top + kotak.height / 2;
    const batas = kotak.width * 0.34;

    let geserX = event.clientX - tengahX;
    let geserY = event.clientY - tengahY;
    const panjang = Math.hypot(geserX, geserY);

    if (panjang > batas) {
      geserX = (geserX / panjang) * batas;
      geserY = (geserY / panjang) * batas;
    }

    nilaiX = geserX / batas;
    nilaiY = geserY / batas;
    tongkat.style.transform = `translate(calc(-50% + ${geserX}px), calc(-50% + ${geserY}px))`;
  }

  function berhenti(event) {
    if (event.pointerId !== penunjukAktif) return;
    penunjukAktif = null;
    nilaiX = 0;
    nilaiY = 0;
    tongkat.style.transform = "translate(-50%, -50%)";
    lingkaran.classList.remove("aktif");
  }

  lingkaran.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    penunjukAktif = event.pointerId;
    lingkaran.setPointerCapture?.(event.pointerId);
    lingkaran.classList.add("aktif");
    perbarui(event);
  });

  lingkaran.addEventListener("pointermove", (event) => {
    if (event.pointerId !== penunjukAktif) return;
    event.preventDefault();
    event.stopPropagation();
    perbarui(event);
  });

  lingkaran.addEventListener("pointerup", berhenti);
  lingkaran.addEventListener("pointercancel", berhenti);

  return {
    nilai() {
      const kekuatan = Math.hypot(nilaiX, nilaiY);
      if (kekuatan < 0.12) return { x: 0, y: 0, kekuatan: 0 };
      return { x: nilaiX, y: nilaiY, kekuatan: Math.min(1, kekuatan) };
    }
  };
}
