export function buatKameraRoblox(camera, canvas) {
  let yaw = 0;              // putaran kiri-kanan mengelilingi karakter
  let pitch = 0.48;         // tinggi kamera
  let jarak = 24;           // jarak kamera dari karakter
  const penunjuk = new Map();
  let jarakCubitTerakhir = 0;

  canvas.style.touchAction = "none";

  canvas.addEventListener("pointerdown", (event) => {
    penunjuk.set(event.pointerId, { x: event.clientX, y: event.clientY });
    canvas.setPointerCapture?.(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    const sebelumnya = penunjuk.get(event.pointerId);
    if (!sebelumnya) return;

    const sekarang = { x: event.clientX, y: event.clientY };
    penunjuk.set(event.pointerId, sekarang);

    if (penunjuk.size === 1) {
      const geserX = sekarang.x - sebelumnya.x;
      const geserY = sekarang.y - sebelumnya.y;

      // Geser layar/mouse untuk memutar kamera mengelilingi karakter.
      yaw -= geserX * 0.006;
      pitch += geserY * 0.004;
      pitch = Math.max(0.16, Math.min(1.12, pitch));
    } else if (penunjuk.size === 2) {
      const [a, b] = [...penunjuk.values()];
      const jarakCubit = Math.hypot(a.x - b.x, a.y - b.y);

      if (jarakCubitTerakhir > 0) {
        jarak *= jarakCubitTerakhir / jarakCubit;
        jarak = Math.max(11, Math.min(36, jarak));
      }
      jarakCubitTerakhir = jarakCubit;
    }
  });

  function lepas(event) {
    penunjuk.delete(event.pointerId);
    if (penunjuk.size < 2) jarakCubitTerakhir = 0;
  }

  canvas.addEventListener("pointerup", lepas);
  canvas.addEventListener("pointercancel", lepas);

  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    jarak += event.deltaY * 0.02;
    jarak = Math.max(11, Math.min(36, jarak));
  }, { passive: false });

  return {
    // Arah depan dan kanan menurut kamera, dipakai WASD dan analog.
    arah() {
      const depan = { x: -Math.sin(yaw), z: -Math.cos(yaw) };
      const kanan = { x: Math.cos(yaw), z: -Math.sin(yaw) };
      return { depan, kanan };
    },

    ikuti(karakter, delta) {
      const targetX = karakter.position.x;
      const targetY = karakter.position.y + 2.4;
      const targetZ = karakter.position.z;

      const mendatar = Math.cos(pitch) * jarak;
      const tujuanX = targetX + Math.sin(yaw) * mendatar;
      const tujuanY = targetY + Math.sin(pitch) * jarak;
      const tujuanZ = targetZ + Math.cos(yaw) * mendatar;

      const halus = Math.min(1, delta * 10);
      camera.position.x += (tujuanX - camera.position.x) * halus;
      camera.position.y += (tujuanY - camera.position.y) * halus;
      camera.position.z += (tujuanZ - camera.position.z) * halus;
      camera.lookAt(targetX, targetY, targetZ);
    }
  };
}
