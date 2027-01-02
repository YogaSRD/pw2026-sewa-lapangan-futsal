"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function FormLogin() {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);

  async function kirim(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPesan("");
    setMemuat(true);

    const { data, error } = await authClient.signIn.email({
      email: form.get("email"),
      password: form.get("password"),
    });

    setMemuat(false);
    if (error) {
      setPesan(
        error.status === 401
          ? "Email atau password salah."
          : "Login gagal karena gangguan server. Coba lagi nanti."
      );
      return;
    }
    router.push(data.user.role === "admin" ? "/dashboard" : "/");
    router.refresh();
  }

  return (
    <form onSubmit={kirim} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Email</span>
        <input name="email" type="email" autoComplete="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
      </label>
      {pesan && <p role="alert" className="text-sm text-red-600">{pesan}</p>}
      <button disabled={memuat} className="w-full rounded-full bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {memuat ? "Memproses..." : "Login"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Belum punya akun? <Link href="/register" className="font-semibold text-blue-700 underline">Daftar</Link>
      </p>
    </form>
  );
}