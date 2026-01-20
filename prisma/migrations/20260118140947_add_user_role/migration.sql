-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('admin', 'users');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'users';
