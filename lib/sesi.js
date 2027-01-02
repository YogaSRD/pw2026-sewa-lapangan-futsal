import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Mengembalikan { user, session }, atau null kalau belum login.
export async function ambilSesi() {
  return auth.api.getSession({ headers: await headers() });
}

// Untuk halaman yang butuh login.
export async function wajibLogin() {
  const sesi = await ambilSesi();
  if (!sesi) redirect("/login");
  return sesi.user;
}

// Untuk halaman dan Server Action khusus admin.
export async function wajibAdmin() {
  const user = await wajibLogin();
  if (user.role !== "admin") redirect("/");
  return user;
}

// Untuk Route Handler: balas 401 atau 403, bukan redirect.
export async function cekAksesApi({ admin = false } = {}) {
  const sesi = await ambilSesi();
  if (!sesi) {
    return { error: Response.json({ pesan: "Silakan login dulu" }, { status: 401 }) };
  }
  if (admin && sesi.user.role !== "admin") {
    return { error: Response.json({ pesan: "Khusus admin" }, { status: 403 }) };
  }
  return { user: sesi.user };
}