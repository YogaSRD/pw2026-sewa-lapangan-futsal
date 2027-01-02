import FormLogin from "@/components/FormLogin";

export const metadata = {
  title: "Login",
  description: "Masuk untuk memesan lapangan futsal.",
};

export default function HalamanLogin() {
  return (
    <section className="bg-slate-50 px-4 py-14">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-4xl">Login</h1>
        <FormLogin />
      </div>
    </section>
  );
}