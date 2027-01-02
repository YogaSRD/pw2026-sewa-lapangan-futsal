"use client";

import { formatJam } from "@/lib/format-booking";

// Mengubah kondisi slot menjadi warna tombol.
function gaya(tersedia, aktif) {
  if (!tersedia) return "bg-slate-200 text-slate-500 cursor-not-allowed";
  if (aktif) return "bg-blue-700 text-white ring-2 ring-blue-300";
  return "bg-white text-slate-700 hover:bg-blue-50 border border-slate-200";
}

export default function GridJadwal({ jadwal, pilihan, onPilih }) {
  if (!jadwal.length) {
    return <p className="text-slate-500">Belum ada lapangan aktif.</p>;
  }

  function dipilih(lapanganId, jam) {
    return pilihan?.lapanganId === lapanganId && pilihan?.jam === jam;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3">
      <h2 className="mb-3 text-xl font-semibold">Pilih Jadwal Lapangan</h2>
      <p className="mb-3 text-sm text-slate-600">
        Klik jam kosong untuk memilih. Semua waktu dalam WIB.
      </p>
      <div className="mb-3 flex flex-wrap gap-3 text-xs">
        <span>
          <span className="inline-block size-3 rounded bg-white border" />{" "}
          Kosong
        </span>
        <span>
          <span className="inline-block size-3 rounded bg-blue-700" /> Dipilih
        </span>
        <span>
          <span className="inline-block size-3 rounded bg-slate-200" /> Terisi
        </span>
      </div>

      <table className="w-full border-collapse text-center text-sm">
        <thead>
          <tr>
            <th scope="col" className="p-2 text-left">
              Jam
            </th>
            {jadwal.map((lapangan) => (
              <th key={lapangan.id} scope="col" className="min-w-24 p-2">
                {lapangan.nama}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jadwal[0].slot.map(({ jam }, baris) => (
            <tr key={jam}>
              <th scope="row" className="p-2 text-left font-medium">
                {formatJam(jam)}
              </th>
              {jadwal.map((lapangan) => {
                const { tersedia } = lapangan.slot[baris];
                const aktif = dipilih(lapangan.id, jam);
                return (
                  <td key={lapangan.id}>
                    <button
                      type="button"
                      disabled={!tersedia}
                      aria-pressed={aktif}
                      aria-label={`${lapangan.nama} jam ${formatJam(jam)}`}
                      onClick={() => onPilih(lapangan.id, jam)}
                      className={`w-full rounded-lg px-2 py-2 ${gaya(tersedia, aktif)}`}
                    >
                      {tersedia ? (aktif ? "Dipilih" : "Kosong") : "Terisi"}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
