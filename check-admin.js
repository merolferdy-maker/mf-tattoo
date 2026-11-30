const {PrismaClient} = require('@prisma/client');
const p = new PrismaClient();
p.user.findUnique({where:{email:'admin@studio.com'}})
  .then(u => {
    console.log(u ? 'found' : 'not found');
    if (u) console.log('passwordHash:', u.password);
  })
  .finally(() => p.$disconnect());