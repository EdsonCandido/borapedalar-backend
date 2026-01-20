import env from "@/config/env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import logger from "@/middlewares/logger";

const connectionString = env.DATABASE_URL;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminLogin = env.ADMIN_LOGIN;

  const adminExists = await prisma.user.findFirst({
    where: {
      role: UserRole.admin,
    },
  });

  if (adminExists) {
    logger.info("Admin já existe. Seed ignorado.");
    return;
  }

  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);

  await prisma.user.create({
    data: {
      name: "Edson",
      login: adminLogin,
      password: passwordHash,
      role: UserRole.admin,
      isActive: true,
    },
  });

  logger.info("Admin criado com sucesso.");
}

main()
  .catch((e) => {
    logger.error("Erro ao executar seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
