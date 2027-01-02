import Link from "next/link";
import NavLink from "@/components/NavLink";
import TombolLogout from "@/components/TombolLogout";
import { ambilSesi } from "@/lib/sesi";

export default async function Navbar() {
  const sesi = await ambilSesi();

  return (
    <header className="sticky top-0 z-20 bg-blue-950 text-sm text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-4 py-3">
        <Link href="/" className="font-judul text-xl whitespace-nowrap sm:text-2xl">
          Sewa Futsal
        </Link>

        <div className="ml-auto flex items-center gap-2 md:order-last">
          {sesi ? (
            <>
              <span className="hidden max-w-40 truncate text-blue-100 sm:block">
                Halo, {sesi.user.name}
              </span>
              <TombolLogout />
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full border border-white/40 px-4 py-2 font-semibold hover:bg-white/10">
                Login
              </Link>
              <Link href="/register" className="rounded-full bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-500">
                Daftar
              </Link>
            </>
          )}
        </div>

        {/* Di HP, menu pindah ke baris kedua dan bisa digeser ke samping. */}
        <nav
          aria-label="Menu utama"
          className="flex w-full gap-6 overflow-x-auto pt-3 pb-2 whitespace-nowrap md:w-auto md:overflow-visible md:py-0"
        >
          <NavLink href="/">Beranda</NavLink>
          <NavLink href="/lapangan">Lapangan</NavLink>
          <NavLink href="/tentang">Tentang</NavLink>
          {sesi && <NavLink href="/booking">Booking Saya</NavLink>}
          {sesi?.user.role === "admin" && <NavLink href="/dashboard">Dashboard</NavLink>}
        </nav>
      </div>
    </header>
  );
}