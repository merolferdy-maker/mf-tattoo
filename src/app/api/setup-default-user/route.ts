import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const DEFAULT_USER_ID = "default-user";
const DEFAULT_EMAIL = "admin@studio.com";
const DEFAULT_PASSWORD = "admin123";

export async function POST() {
  try {
    const existing = await prisma.user.findUnique({ where: { id: DEFAULT_USER_ID } });
    if (existing) {
      return NextResponse.json({ ok: true, message: "Default user already exists", email: existing.email });
    }

    const emailExists = await prisma.user.findUnique({ where: { email: DEFAULT_EMAIL } });
    if (emailExists) {
      await prisma.user.update({
        where: { id: emailExists.id },
        data: { id: DEFAULT_USER_ID },
      });
      return NextResponse.json({ ok: true, message: "Updated existing user to default ID", email: emailExists.email });
    }

    const hash = await bcrypt.hash(DEFAULT_PASSWORD, 12);
    await prisma.user.create({
      data: {
        id: DEFAULT_USER_ID,
        email: DEFAULT_EMAIL,
        passwordHash: hash,
        name: "Admin",
        role: "ADMIN",
      },
    });
    return NextResponse.json({ ok: true, message: "Created default user", email: DEFAULT_EMAIL });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}