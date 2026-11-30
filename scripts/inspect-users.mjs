import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({ select: { id: true, email: true, name: true } });
  console.log('USERS:', JSON.stringify(users, null, 2));
  for (const u of users) {
    const [sessions, machines, inks, portfolio] = await Promise.all([
      prisma.sessionLog.count({ where: { userId: u.id } }),
      prisma.machine.count({ where: { userId: u.id } }),
      prisma.inkProduct.count({ where: { userId: u.id } }),
      prisma.portfolioEntry.count({ where: { userId: u.id } }),
    ]);
    console.log(`USER ${u.id} (${u.email}): sessions=${sessions}, machines=${machines}, inks=${inks}, portfolio=${portfolio}`);
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());