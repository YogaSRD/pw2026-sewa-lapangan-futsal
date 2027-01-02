import { Barlow, Barlow_Condensed } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

// Font isi: mudah dibaca untuk teks, form, dan tabel.
const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Font judul: tebal, miring, dan rapat supaya terkesan sporty.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "800",
  style: "italic",
});

export const metadata = {
  title: {
    default: "Sewa Lapangan Futsal",
    template: "%s | Sewa Lapangan Futsal",
  },
  description: "Lihat jadwal dan pesan lapangan futsal secara online.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}