-- CreateEnum
CREATE TYPE "AsalBooking" AS ENUM ('ONLINE', 'DI_TEMPAT');

-- CreateEnum
CREATE TYPE "JenisBayar" AS ENUM ('PENUH', 'DP');

-- CreateEnum
CREATE TYPE "StatusBooking" AS ENUM ('MENUNGGU_PEMBAYARAN', 'MENUNGGU_KONFIRMASI', 'DISETUJUI', 'SELESAI', 'KEDALUWARSA', 'DIBATALKAN', 'DITOLAK', 'TIDAK_HADIR');

-- CreateEnum
CREATE TYPE "StatusPembayaran" AS ENUM ('BELUM_BAYAR', 'DP', 'LUNAS');

-- CreateEnum
CREATE TYPE "JenisPembayaran" AS ENUM ('DP', 'PELUNASAN', 'PENUH');

-- CreateEnum
CREATE TYPE "MetodePembayaran" AS ENUM ('MIDTRANS', 'TUNAI');

-- CreateEnum
CREATE TYPE "StatusTransaksi" AS ENUM ('PENDING', 'BERHASIL', 'GAGAL');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "no_hp" TEXT;

-- CreateTable
CREATE TABLE "Lapangan" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "harga_per_jam" INTEGER NOT NULL,
    "foto_url" TEXT,
    "aktif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Lapangan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Fasilitas" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,

    CONSTRAINT "Fasilitas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Booking" (
    "id" SERIAL NOT NULL,
    "kode" TEXT NOT NULL,
    "asal" "AsalBooking" NOT NULL DEFAULT 'ONLINE',
    "user_id" TEXT NOT NULL,
    "lapangan_id" INTEGER NOT NULL,
    "mulai" TIMESTAMP(3) NOT NULL,
    "selesai" TIMESTAMP(3) NOT NULL,
    "total_harga" INTEGER NOT NULL,
    "jenis_bayar" "JenisBayar" NOT NULL,
    "jumlah_dp" INTEGER NOT NULL DEFAULT 0,
    "status_booking" "StatusBooking" NOT NULL DEFAULT 'MENUNGGU_PEMBAYARAN',
    "status_pembayaran" "StatusPembayaran" NOT NULL DEFAULT 'BELUM_BAYAR',
    "batas_bayar" TIMESTAMP(3),
    "batas_konfirmasi" TIMESTAMP(3),
    "waktu_checkin" TIMESTAMP(3),
    "alasan_penolakan" TEXT,
    "disetujui_oleh" TEXT,
    "dibuat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pembayaran" (
    "id" SERIAL NOT NULL,
    "booking_id" INTEGER NOT NULL,
    "jenis" "JenisPembayaran" NOT NULL,
    "metode" "MetodePembayaran" NOT NULL,
    "order_id" TEXT,
    "jumlah" INTEGER NOT NULL,
    "status" "StatusTransaksi" NOT NULL DEFAULT 'PENDING',
    "dicatat_oleh" TEXT,
    "dibayar_pada" TIMESTAMP(3),

    CONSTRAINT "Pembayaran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Refund" (
    "id" SERIAL NOT NULL,
    "pembayaran_id" INTEGER NOT NULL,
    "jumlah" INTEGER NOT NULL,
    "alasan" TEXT NOT NULL,
    "diproses_oleh" TEXT,
    "direfund_pada" TIMESTAMP(3),
    "dibuat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Refund_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_FasilitasToLapangan" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_FasilitasToLapangan_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lapangan_slug_key" ON "Lapangan"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Fasilitas_nama_key" ON "Fasilitas"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "Booking_kode_key" ON "Booking"("kode");

-- CreateIndex
CREATE INDEX "Booking_lapangan_id_mulai_idx" ON "Booking"("lapangan_id", "mulai");

-- CreateIndex
CREATE INDEX "Booking_user_id_idx" ON "Booking"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Pembayaran_order_id_key" ON "Pembayaran"("order_id");

-- CreateIndex
CREATE INDEX "Pembayaran_booking_id_idx" ON "Pembayaran"("booking_id");

-- CreateIndex
CREATE UNIQUE INDEX "Refund_pembayaran_id_key" ON "Refund"("pembayaran_id");

-- CreateIndex
CREATE INDEX "_FasilitasToLapangan_B_index" ON "_FasilitasToLapangan"("B");

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_disetujui_oleh_fkey" FOREIGN KEY ("disetujui_oleh") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_lapangan_id_fkey" FOREIGN KEY ("lapangan_id") REFERENCES "Lapangan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pembayaran" ADD CONSTRAINT "Pembayaran_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "Booking"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pembayaran" ADD CONSTRAINT "Pembayaran_dicatat_oleh_fkey" FOREIGN KEY ("dicatat_oleh") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Refund" ADD CONSTRAINT "Refund_pembayaran_id_fkey" FOREIGN KEY ("pembayaran_id") REFERENCES "Pembayaran"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Refund" ADD CONSTRAINT "Refund_diproses_oleh_fkey" FOREIGN KEY ("diproses_oleh") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FasilitasToLapangan" ADD CONSTRAINT "_FasilitasToLapangan_A_fkey" FOREIGN KEY ("A") REFERENCES "Fasilitas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_FasilitasToLapangan" ADD CONSTRAINT "_FasilitasToLapangan_B_fkey" FOREIGN KEY ("B") REFERENCES "Lapangan"("id") ON DELETE CASCADE ON UPDATE CASCADE;
