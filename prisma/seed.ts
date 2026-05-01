import { prisma } from './prisma';

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.walletStock.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.stock.deleteMany();

  console.log('Database seeded successfully (empty state).');
}

main()
  .catch((error) => {
    console.error('Database seed failed.');
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
