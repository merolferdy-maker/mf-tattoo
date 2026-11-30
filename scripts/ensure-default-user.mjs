import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const DEFAULT_USER_ID = 'default-user';
const DEFAULT_EMAIL = 'admin@studio.com';
const DEFAULT_PASSWORD = 'admin123';

async function main() {
  const existing = await prisma.user.findUnique({ where: { id: DEFAULT_USER_ID } });
  if (existing) {
    console.log('Default user already exists:', existing.email);
    return;
  }

  const emailExists = await prisma.user.findUnique({ where: { email: DEFAULT_EMAIL } });
  if (emailExists) {
    await prisma.user.update({
      where: { id: emailExists.id },
      data: { id: DEFAULT_USER_ID },
    });
    console.log('Updated existing user to default ID:', emailExists.email);
    return;
  }

  const hash = await bcrypt.hash(DEFAULT_PASSWORD, 12);
  await prisma.user.create({
    data: {
      id: DEFAULT_USER_ID,
      email: DEFAULT_EMAIL,
      passwordHash: hash,
      name: 'Admin',
      role: 'ADMIN',
    },
  });
  console.log('Created default user:', DEFAULT_EMAIL);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());