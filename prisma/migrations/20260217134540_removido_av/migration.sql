/*
  Warnings:

  - The values [AV] on the enum `OrganizationUserRole` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "OrganizationUserRole_new" AS ENUM ('OWNER', 'ADMIN', 'MEMBER', 'READONLY');
ALTER TABLE "public"."organizations_users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "organizations_users" ALTER COLUMN "role" TYPE "OrganizationUserRole_new" USING ("role"::text::"OrganizationUserRole_new");
ALTER TYPE "OrganizationUserRole" RENAME TO "OrganizationUserRole_old";
ALTER TYPE "OrganizationUserRole_new" RENAME TO "OrganizationUserRole";
DROP TYPE "public"."OrganizationUserRole_old";
ALTER TABLE "organizations_users" ALTER COLUMN "role" SET DEFAULT 'MEMBER';
COMMIT;
