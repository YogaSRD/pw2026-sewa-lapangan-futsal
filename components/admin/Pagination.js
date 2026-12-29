js
import Link from "next/link";

// Dipakai di tabel admin untuk pindah halaman.
export default function Pagination({ basePath, halaman, totalHalaman, cari = "" }) {
  if (totalHalaman <= 1) return null;

  function alamat(nomor) {
    const query = new URLSearchParams();
    if (cari) query.set("cari", cari);
    query.set("halaman", String(nomor));
    return `${basePath}?${query}`;
  }

  return (
    <nav aria-label="Halaman data" className="mt-4 flex items-center gap-4 text-sm">
      {halaman > 1 && < Link href={alamat(halaman - 1)} className="font-semibold text-blue-700 underline">Sebelumnya</Link>}
      <span>Halaman {halaman} dari {totalHalaman}</span>
      {halaman < totalHalaman && < Link href={alamat(halaman + 1)} className="font-semibold text-blue-700 underline">Berikutnya</Link>}
    </nav>
  );
}