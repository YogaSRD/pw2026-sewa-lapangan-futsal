// Semua nominal dihitung di server, bukan dikirim dari browser.
export function hitungTotal(hargaPerJam, mulai, selesai) {
  const jam = (selesai.getTime() - mulai.getTime()) / (60 * 60 * 1000);
  if (!Number.isInteger(jam) || jam < 1) {
    throw new Error("Durasi harus kelipatan 1 jam, minimal 1 jam");
  }
  return hargaPerJam * jam;
}

// Midtrans hanya menerima rupiah bulat, jadi DP dibulatkan ke atas.
export function hitungDp(total) {
  return Math.ceil(total / 2);
}

export function hitungTagihanAwal(total, jenisBayar) {
  return jenisBayar === "DP" ? hitungDp(total) : total;
}