// lib/validasi-lapangan.js
// Dipakai oleh form admin (Server Action) dan REST API, supaya aturannya sama.

const POLA_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const POLA_FOTO = /^\/gambar\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/i;
const HARGA_MAKSIMAL = 10_000_000;
const ID_MAKSIMAL = 2_147_483_647; // batas tipe Int di PostgreSQL

const teks = (nilai) => (typeof nilai === "string" ? nilai.trim() : "");

// Mengubah "12" menjadi 12. Kalau bukan ID yang benar, hasilnya null.
export function bacaId(nilai) {
  const id = typeof nilai === "string" && nilai.trim() ? Number(nilai) : nilai;
  return Number.isInteger(id) && id > 0 && id <= ID_MAKSIMAL ? id : null;
}

// Hasilnya { data } kalau semua benar, atau { salah } berisi pesan per kolom.
export function periksaLapangan(isian) {
  const salah = {};

  const nama = teks(isian.nama);
  if (!nama) salah.nama = "Nama lapangan wajib diisi";
  else if (nama.length > 60) salah.nama = "Nama lapangan maksimal 60 huruf";

  const slug = teks(isian.slug);
  if (!slug) salah.slug = "Slug wajib diisi";
  else if (slug.length > 60) salah.slug = "Slug maksimal 60 huruf";
  else if (!POLA_SLUG.test(slug)) salah.slug = "Slug hanya boleh huruf kecil, angka, dan tanda hubung, misalnya lapangan-1";

  const deskripsi = teks(isian.deskripsi);
  if (!deskripsi) salah.deskripsi = "Deskripsi wajib diisi";
  else if (deskripsi.length > 500) salah.deskripsi = "Deskripsi maksimal 500 huruf";

  // Isian form selalu berupa teks, sedangkan API mengirim angka. Keduanya diterima.
  const harga = teks(isian.harga_per_jam) ? Number(isian.harga_per_jam) : isian.harga_per_jam;
  if (!Number.isInteger(harga)) salah.harga_per_jam = "Harga wajib diisi dengan angka bulat, misalnya 150000";
  else if (harga <= 0) salah.harga_per_jam = "Harga harus lebih dari 0";
  else if (harga > HARGA_MAKSIMAL) salah.harga_per_jam = "Harga maksimal 10.000.000";

  const foto = teks(isian.foto_url);
  if (foto && !POLA_FOTO.test(foto)) salah.foto_url = "Alamat foto harus seperti /gambar/lapangan-1.jpg";

  if (typeof isian.aktif !== "boolean") salah.aktif = "Status aktif harus true atau false";

  const daftarId = Array.isArray(isian.fasilitas) ? isian.fasilitas.map(bacaId) : [null];
  if (daftarId.includes(null)) salah.fasilitas = "Pilihan fasilitas tidak dikenal";

  if (Object.keys(salah).length > 0) return { salah };
  return {
    data: { nama, slug, deskripsi, harga_per_jam: harga, foto_url: foto || null, aktif: isian.aktif },
    fasilitas: [...new Set(daftarId)].map((id) => ({ id })),
  };
}

export function periksaFasilitas(isian) {
  const nama = teks(isian.nama);
  if (!nama) return { salah: { nama: "Nama fasilitas wajib diisi" } };
  if (nama.length > 40) return { salah: { nama: "Nama fasilitas maksimal 40 huruf" } };
  return { data: { nama } };
}