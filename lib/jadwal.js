export const JAM_BUKA = 8;
export const JAM_TUTUP = 23;

// Server Vercel memakai UTC, jadi zona WIB (+07:00) ditulis jelas.
// Contoh: waktuWib("2027-01-10", 14) = 10 Januari 2027 pukul 14.00 WIB
export function waktuWib(tanggal, jam) {
  return new Date(`${tanggal}T${String(jam).padStart(2, "0")}:00:00+07:00`);
}

// Bentrok kalau dua rentang waktu saling menimpa.
// Memakai < dan >, jadi 14.00-16.00 dan 16.00-18.00 tidak bentrok.
export function bentrok(a, b) {
  return a.mulai < b.selesai && a.selesai > b.mulai;
}

// bookingAktif: booking di satu lapangan yang slotnya masih terisi.
export function daftarSlot(tanggal, bookingAktif, sekarang = new Date()) {
  const slot = [];
  for (let jam = JAM_BUKA; jam < JAM_TUTUP; jam++) {
    const waktu = {
      mulai: waktuWib(tanggal, jam),
      selesai: waktuWib(tanggal, jam + 1),
    };
    const terisi = bookingAktif.some((booking) => bentrok(waktu, booking));
    slot.push({ jam, tersedia: !terisi && waktu.mulai > sekarang });
  }
  return slot;
}
