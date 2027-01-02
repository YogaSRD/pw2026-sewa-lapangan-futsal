import FormRegister from "@/components/FormRegister";

export const metadata = {
  title: "Daftar",
  description: "Buat akun untuk memesan lapangan futsal.",
};

export default function HalamanRegister() {
  return (
    <section className="bg-slate-50 px-4 py-14">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-4xl">Daftar akun</h1>
        <FormRegister />
      </div>
    </section>
  );
}