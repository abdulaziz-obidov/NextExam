import { PrismaClient, RoleName } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles = [RoleName.ADMIN, RoleName.STUDENT];

  for (const name of roles) {
    const exists = await prisma.role.findUnique({ where: { name } });
    if (!exists) {
      await prisma.role.create({ data: { name } });
      console.log(`Created role ${name}`);
    } else {
      console.log(`Role ${name} already exists`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
