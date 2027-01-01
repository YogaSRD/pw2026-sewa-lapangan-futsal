"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import GridJadwal from "@/components/booking/GridJadwal";
import { formatJam, formatRupiah } from "@/lib/format-booking";
import { hitungDp } from "@/lib/hitung-bayar";

const DURASI_MAKSIMAL = 4;

// Menghitung berapa jam berurutan yang masih kosong mulai dari jam yang dipilih.
function hitungDurasiBisa(slot, jamMulai) {
  let durasi = 0;
  while (
    durasi < DURASI_MAKSIMAL &&
    slot.find((s) => s.jam === jamMulai + durasi)?.tersedia
  ) {
    durasi++;
  }
  return durasi;
}

export default function FormBooking({
  jadwal,
  tanggal,
  tanggalAwal,
  tanggalAkhir,
  sudahLogin,
}) {
  const router = useRouter();
  const [pilihan, setPilihan] = useState(null);
  const [jenisBayar, setJenisBayar] = useState("PENUH");
  const [setuju, setSetuju] = useState(false);
  const [pesan, setPesan] = useState("");
  const [mengirim, setMengirim] = useState(false);
  const [memuatJadwal, mulaiMuat] = useTransition();

  const lapangan = jadwal.find((l) => l.id === pilihan?.lapanganId);
  const durasiBisa = lapangan
    ? hitungDurasiBisa(lapangan.slot, pilihan.jam)
    : 0;
  const total = lapangan ? lapangan.harga_per_jam * pilihan.durasi : 0;

  function gantiTanggal(event) {
    const baru = event.target.value;
    if (!baru) return;
    setPilihan(null);
    setPesan("");
    mulaiMuat(() =>
      router.push(`/booking/baru?tanggal=${baru}`, { scroll: false }),
    );
  }

  function pilihSlot(lapanganId, jam) {
    setPilihan({ lapanganId, jam, durasi: 1 });
    setPesan("");
  }

  async function kirim(event) {
    event.preventDefault();
    setPesan("");
    setMengirim(true);

    try {
      const respons = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Harga sengaja tidak dikirim. Server menghitungnya sendiri.
        body: JSON.stringify({
          lapangan_id: pilihan.lapanganId,
          tanggal,
          jam_mulai: pilihan.jam,
          durasi: pilihan.durasi,
          jenis_bayar: jenisBayar,
          setuju_syarat: setuju,
        }),
      });

      if (respons.ok) {
        router.push("/booking");
        return;
      }
      if (respons.status === 401) {
        router.push("/login");
        return;
      }

      const hasil = await respons.json();
      setPesan(hasil.pesan);
      if (respons.status === 409) {
        // Slotnya baru saja diambil orang lain, jadi jadwal dimuat ulang.
        setPilihan(null);
        router.refresh();
      }
    } catch {
      setPesan("Pesanan gagal dikirim. Periksa internetmu, lalu coba lagi.");
    } finally {
      setMengirim(false);
    }
  }

  return (
    <form
      onSubmit={kirim}
      className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start"
    >
      <div className="min-w-0 space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Tanggal main</span>
          <input
            type="date"
            value={tanggal}
            min={tanggalAwal}
            max={tanggalAkhir}
            onChange={gantiTanggal}
            className="mt-1 block rounded-xl border border-slate-300 px-4 py-3"
          />
        </label>
        <div
          aria-busy={memuatJadwal}
          className={memuatJadwal ? "opacity-50" : ""}
        >
          <GridJadwal jadwal={jadwal} pilihan={pilihan} onPilih={pilihSlot} />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl">Pesananmu</h2>

        {lapangan ? (
          <>
            <p>
              {lapangan.nama}, {formatJam(pilihan.jam)} sampai{" "}
              {formatJam(pilihan.jam + pilihan.durasi)} WIB
            </p>
            <label className="block">
              <span className="text-sm font-medium">Durasi</span>
              <select
                value={pilihan.durasi}
                onChange={(e) =>
                  setPilihan({ ...pilihan, durasi: Number(e.target.value) })
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3"
              >
                {Array.from({ length: durasiBisa }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} jam
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">Pembayaran</legend>
              <label className="flex gap-2">
                <input
                  type="radio"
                  name="jenis_bayar"
                  checked={jenisBayar === "PENUH"}
                  onChange={() => setJenisBayar("PENUH")}
                />
                Bayar penuh {formatRupiah(total)}
              </label>
              <label className="flex gap-2">
                <input
                  type="radio"
                  name="jenis_bayar"
                  checked={jenisBayar === "DP"}
                  onChange={() => setJenisBayar("DP")}
                />
                DP 50% {formatRupiah(hitungDp(total))}
              </label>
            </fieldset>
          </>
        ) : (
          <p className="text-slate-600">
            Klik slot kosong di jadwal untuk memilih jam.
          </p>
        )}

        <div className="rounded-xl bg-slate-50 p-4 text-sm">
          <p className="font-semibold">Syarat pemesanan</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
            <li>
              Pesanan perlu disetujui admin. Kalau 2 jam tidak dijawab, otomatis
              disetujui.
            </li>
            <li>
              Yang membayar DP ditunggu sampai 50% durasi. Lewat dari itu
              pesanan hangus.
            </li>
            <li>
              Yang membayar penuh ditunggu sampai jam selesai. Lewat dari itu
              uang hangus.
            </li>
            <li>
              Terlambat tidak mengurangi harga dan tidak menambah waktu bermain.
            </li>
            <li>
              Pesanan yang sudah dibayar hanya bisa dibatalkan lewat admin.
            </li>
          </ul>
        </div>
        <label className="flex gap-2 text-sm">
          <input
            type="checkbox"
            checked={setuju}
            onChange={(e) => setSetuju(e.target.checked)}
          />
          Saya sudah membaca dan menyetujui syarat di atas
        </label>

        {pesan && (
          <p role="alert" className="text-sm text-red-600">
            {pesan}
          </p>
        )}

        {sudahLogin ? (
          <button
            disabled={!lapangan || !setuju || mengirim}
            className="w-full rounded-full bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {mengirim ? "Mengirim..." : "Pesan"}
          </button>
        ) : (
          <Link
            href="/login"
            className="block rounded-full bg-blue-700 px-6 py-3 text-center font-semibold text-white hover:bg-blue-800"
          >
            Login untuk memesan
          </Link>
        )}
      </div>
    </form>
  );
}
