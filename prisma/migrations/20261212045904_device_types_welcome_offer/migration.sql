-- CreateEnum
CREATE TYPE "DeviceType" AS ENUM ('PHONE', 'TABLET', 'COMPUTER', 'TV');

-- AlterEnum
ALTER TYPE "BillingPeriod" ADD VALUE 'DAY';

-- AlterEnum
ALTER TYPE "Plan" ADD VALUE 'MOBILE';

-- AlterTable
ALTER TABLE "Session" ADD COLUMN     "deviceType" "DeviceType" NOT NULL DEFAULT 'COMPUTER';
