import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-sm text-blue-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="font-judul text-2xl text-white">Sewa Lapangan Futsal</p>
          <p className="mt-2">Pesan lapangan futsal indoor secara online.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Menu</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/lapangan" className="hover:underline">Lapangan</Link></li>
            <li><Link href="/tentang" className="hover:underline">Tentang</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Jam buka</p>
          <p className="mt-2">Setiap hari, 08.00 sampai 23.00 WIB</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-blue-200">
        Egyd Computer, Praktikum Web 2026/2027
      </p>
    </footer>
  );
}