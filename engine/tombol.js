export function buatPembacaTombol() {
  const tombolDitekan = new Set();

  window.addEventListener("keydown", (event) => {
    tombolDitekan.add(event.code);
  });

  window.addEventListener("keyup", (event) => {
    tombolDitekan.delete(event.code);
  });

  window.addEventListener("blur", () => {
    tombolDitekan.clear();
  });

  return {
    ditekan(kode) {
      return tombolDitekan.has(kode);
    }
  };
}
