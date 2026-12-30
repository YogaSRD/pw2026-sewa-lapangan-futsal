
"use client";

import { useRef, useState, useTransition } from "react";

// aksi adalah Server Action yang menerima id.
// Kalau gagal, aksi mengembalikan { pesan: "..." }.
export default function TombolHapus({ id, nama, aksi }) {
  const dialogRef = useRef(null);
  const [pesan, setPesan] = useState("");
  const [memuat, mulai] = useTransition();

  function hapus() {
    mulai(async () => {
      const hasil = await aksi(id);
      if (hasil?.pesan) {
        setPesan(hasil.pesan);
        return;
      }
      dialogRef.current?.close();
    });
  }

  function buka() {
    setPesan("");
    dialogRef.current?.showModal();
  }

  return (
    <>
      <button type="button" onClick={buka} className="text-sm text-red-600 underline">
        Hapus
      </button>
      <dialog ref={dialogRef} className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl p-6 backdrop:bg-black/40">
        <p>Hapus <strong>{nama}</strong>? Data yang dihapus tidak bisa dikembalikan.</p>
        {pesan && <p role="alert" className="mt-2 text-sm text-red-600">{pesan}</p>}
        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={() => dialogRef.current?.close()} className="rounded-full border border-slate-300 px-4 py-2 text-sm">
            Batal
          </button>
          <button
            type="button"
            onClick={hapus}
            disabled={memuat}
            className="rounded-full bg-red-600 px-4 py-2 text-sm text-white disabled:opacity-60"
          >
            {memuat ? "Menghapus..." : "Ya, hapus"}
          </button>
        </div>
      </dialog>
    </>
  );
}





