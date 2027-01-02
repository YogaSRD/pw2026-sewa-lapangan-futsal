"use client";

// Tampil otomatis kalau sebuah halaman gagal, misalnya database tidak bisa dihubungi.
export default function HalamanError({ retry }) {
  return (
    <section role="alert" className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-4xl">Terjadi kesalahan</h1>
      <p className="mt-2 text-slate-600">Halaman gagal dimuat. Coba lagi sebentar lagi.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 rounded-full bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
      >
        Coba lagi
      </button>
    </section>
  );
}