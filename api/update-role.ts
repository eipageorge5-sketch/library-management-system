import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.update({
    where: { email: 'librarian@test.com' },
    data: { role: 'LIBRARIAN' },
  });
  console.log('✅ Role updated to LIBRARIAN!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());