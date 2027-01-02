import { auth } from "../../lib/auth.js";
import { prisma } from "../../lib/prisma.js";

async function buatAkun({ name, email, password, role }) {
  if (!password) throw new Error(`Password untuk ${email} belum diisi di .env`);

  const sudahAda = await prisma.user.findUnique({ where: { email } });
  if (!sudahAda) {
    // Lewat Better Auth supaya password disimpan dalam bentuk hash.
    await auth.api.signUpEmail({ body: { name, email, password } });
  }
  await prisma.user.update({ where: { email }, data: { role } });
}

export async function seedAkun() {
  await buatAkun({
    name: "Admin Demo",
    email: "admin@demo.id",
    password: process.env.SEED_ADMIN_PASSWORD="12345678",
    
    role: "admin",
  });
  await buatAkun({
    name: "User Demo",
    email: "user@demo.id",
    password: process.env.SEED_ADMIN_PASSWORD="12345678",
    role: "user",
  });
  console.log("Akun demo siap");
}