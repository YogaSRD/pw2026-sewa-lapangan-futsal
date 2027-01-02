"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function FormRegister() {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);

  async function kirim(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPesan("");
    setMemuat(true);

    const { error } = await authClient.signUp.email({
      name: form.get("nama"),
      email: form.get("email"),
      password: form.get("password"),
      no_hp: form.get("no_hp").trim() || undefined, // kosong berarti tidak disimpan
    });

    setMemuat(false);
    if (error) {
      if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
        setPesan("Email sudah terdaftar. Silakan login.");
      } else if (error.status >= 500) {
        setPesan("Pendaftaran gagal karena gangguan server. Coba lagi nanti.");
      } else {
        setPesan("Pendaftaran gagal. Periksa lagi isianmu.");
      }
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form onSubmit={kirim} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Nama</span>
        <input name="nama" autoComplete="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Email</span>
        <input name="email" type="email" autoComplete="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Nomor HP (boleh kosong)</span>
        <input name="no_hp" type="tel" autoComplete="tel" maxLength={20} className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Password (minimal 8 karakter)</span>
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3"
        />
      </label>
      {pesan && <p role="alert" className="text-sm text-red-600">{pesan}</p>}
      <button disabled={memuat} className="w-full rounded-full bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {memuat ? "Memproses..." : "Daftar"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Sudah punya akun? <Link href="/login" className="font-semibold text-blue-700 underline">Login</Link>
      </p>
    </form>
  );
}