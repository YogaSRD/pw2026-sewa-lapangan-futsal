import { CalendarDays, CreditCard, Gauge, ListChecks, MapPin } from "lucide-react";
import NavLink from "@/components/NavLink";
import { wajibAdmin } from "@/lib/sesi";

const menu = [
  { href: "/dashboard", teks: "Ringkasan", Ikon: Gauge, tepat: true },
  { href: "/dashboard/lapangan", teks: "Lapangan", Ikon: MapPin },
  { href: "/dashboard/fasilitas", teks: "Fasilitas", Ikon: ListChecks },
  { href: "/dashboard/booking", teks: "Booking", Ikon: CalendarDays },
  { href: "/dashboard/pembayaran", teks: "Pembayaran", Ikon: CreditCard },
];

export default async function LayoutDashboard({ children }) {
  await wajibAdmin();

  return (
    <div className="min-h-[70vh] bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
        <nav
          aria-label="Menu dashboard"
          className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 text-sm md:w-52 md:shrink-0 md:flex-col md:self-start"
        >
          {menu.map(({ href, teks, Ikon, tepat }) => (
            <NavLink
              key={href}
              href={href}
              tepat={tepat}
              gaya="flex items-center gap-3 rounded-xl px-3 py-2 whitespace-nowrap"
              gayaAktif="bg-blue-700 font-semibold text-white"
            >
              <Ikon size={18} aria-hidden="true" />
              {teks}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-6">
          {children}
        </div>
      </div>
    </div>
  );
}