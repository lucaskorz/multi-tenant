/*
  Warnings:

  - You are about to drop the `interactions` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `leads` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `organizations` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `organizations_users` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `users` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "interactions" DROP CONSTRAINT "interactions_lead_id_fkey";

-- DropForeignKey
ALTER TABLE "interactions" DROP CONSTRAINT "interactions_organization_id_fkey";

-- DropForeignKey
ALTER TABLE "leads" DROP CONSTRAINT "leads_organization_id_fkey";

-- DropForeignKey
ALTER TABLE "organizations_users" DROP CONSTRAINT "organizations_users_organization_id_fkey";

-- DropForeignKey
ALTER TABLE "organizations_users" DROP CONSTRAINT "organizations_users_user_id_fkey";

-- DropTable
DROP TABLE "interactions";

-- DropTable
DROP TABLE "leads";

-- DropTable
DROP TABLE "organizations";

-- DropTable
DROP TABLE "organizations_users";

-- DropTable
DROP TABLE "users";

-- DropEnum
DROP TYPE "OrganizationUserRole";
