"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// "gaya" untuk semua keadaan, "gayaAktif" hanya saat halamannya sedang dibuka.
export default function NavLink({
  href,
  tepat = false,
  gaya = "hover:underline",
  gayaAktif = "font-semibold underline underline-offset-8 decoration-2",
  children,
}) {
  const pathname = usePathname();
  const aktif =
    href === "/" || tepat
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={aktif ? "page" : undefined}
      className={aktif ? `${gaya} ${gayaAktif}` : gaya}
    >
      {children}
    </Link>
  );
}