import Form from "next/form";

// Menekan Enter atau tombol Cari membuka alamat baru, misalnya /dashboard/lapangan?cari=satu
export default function KotakCari({ basePath, cari = "", placeholder = "Cari..." }) {
  return (
    <Form action={basePath} className="flex gap-2">
      <input
        key={cari}
        name="cari"
        type="search"
        defaultValue={cari}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full max-w-xs rounded-xl border border-slate-300 px-3 py-2 text-sm"
      />
      <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm">Cari</button>
    </Form>
  );
}