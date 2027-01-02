"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function TombolLogout() {
  const router = useRouter();

  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={keluar}
      className="rounded-full border border-white/40 px-4 py-2 font-semibold hover:bg-white/10"
    >
      Logout
    </button>
  );
}