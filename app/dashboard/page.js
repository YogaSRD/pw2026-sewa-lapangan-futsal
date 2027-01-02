import { wajibAdmin } from "@/lib/sesi";

export const metadata = {
  title: "Dashboard",
  description: "Ringkasan data untuk admin.",
};

export default async function HalamanDashboard() {
  const admin = await wajibAdmin();
  return <h1 className="text-4xl">Selamat datang, {admin.name}</h1>;
}