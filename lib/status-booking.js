const STATUS_AKTIF = [
  "MENUNGGU_PEMBAYARAN",
  "MENUNGGU_KONFIRMASI",
  "DISETUJUI",
];

// Menghitung status yang berlaku sekarang, tanpa mengubah database.
export function statusEfektif(booking, sekarang = new Date()) {
  let status = booking.status_booking;

  if (status === "MENUNGGU_PEMBAYARAN" && sekarang > booking.batas_bayar) {
    return "KEDALUWARSA";
  }

  // Admin tidak merespons sampai batas waktu, jadi disetujui otomatis.
  if (
    status === "MENUNGGU_KONFIRMASI" &&
    booking.batas_konfirmasi &&
    sekarang > booking.batas_konfirmasi
  ) {
    status = "DISETUJUI";
  }

  if (status !== "DISETUJUI") return status;

  if (booking.waktu_checkin) {
    return sekarang > booking.selesai ? "SELESAI" : "DISETUJUI";
  }

  // Belum hadir: DP ditunggu sampai 50% durasi, lunas sampai jam selesai.
  const mulai = booking.mulai.getTime();
  const selesai = booking.selesai.getTime();
  const batasHadir =
    booking.status_pembayaran === "LUNAS"
      ? selesai
      : mulai + (selesai - mulai) / 2;

  return sekarang.getTime() > batasHadir ? "TIDAK_HADIR" : "DISETUJUI";
}

export function slotTerisi(booking, sekarang = new Date()) {
  return STATUS_AKTIF.includes(statusEfektif(booking, sekarang));
}
