// Zona waktu ditulis jelas supaya hasil di server dan browser sama.
const ZONA = "Asia/Jakarta";

export function formatRupiah(angka) {
  return `Rp${angka.toLocaleString("id-ID")}`;
}

export function formatTanggal(waktu) {
  return waktu.toLocaleDateString("id-ID", {
    timeZone: ZONA,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Contoh: formatJam(14) = "14.00"
export function formatJam(jam) {
  return `${String(jam).padStart(2, "0")}.00`;
}

export function formatPukul(waktu) {
  return waktu
    .toLocaleTimeString("id-ID", {
      timeZone: ZONA,
      hour: "2-digit",
      minute: "2-digit",
    })
    .replace(":", ".");
}
