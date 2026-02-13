const { PrismaClient } = require('@prisma/client');
(async () => {
  const prisma = new PrismaClient();
  try {
    const user = await prisma.user.findUnique({ where: { email: 'admin@ecommerce.com' } });
    console.log('User record (null if not found):');
    console.log(user);
  } catch (err) {
    console.error('Error querying user:', err.message);
  } finally {
    await prisma.$disconnect();
  }
})();
