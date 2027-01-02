// Tampil otomatis selama halaman menunggu data.
export default function Memuat() {
  return (
    <div role="status" className="mx-auto max-w-6xl animate-pulse space-y-4 px-4 py-14">
      <span className="sr-only">Memuat halaman...</span>
      <div className="h-12 w-64 max-w-full rounded-xl bg-slate-200" />
      <div className="h-48 rounded-2xl bg-slate-100" />
    </div>
  );
}