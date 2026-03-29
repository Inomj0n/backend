/*
  Warnings:

  - You are about to drop the column `description` on the `Category` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Category` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `News` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `News` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Product` table. All the data in the column will be lost.
  - Added the required column `nameEn` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameRu` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameUz` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionEn` to the `News` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionRu` to the `News` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionUz` to the `News` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionEn` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionRu` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descriptionUz` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameEn` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameRu` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameUz` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Category_name_key";

-- AlterTable
ALTER TABLE "Category" DROP COLUMN "description",
DROP COLUMN "name",
ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "descriptionRu" TEXT,
ADD COLUMN     "descriptionUz" TEXT,
ADD COLUMN     "nameEn" TEXT NOT NULL,
ADD COLUMN     "nameRu" TEXT NOT NULL,
ADD COLUMN     "nameUz" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "News" DROP COLUMN "description",
DROP COLUMN "title",
ADD COLUMN     "descriptionEn" TEXT NOT NULL,
ADD COLUMN     "descriptionRu" TEXT NOT NULL,
ADD COLUMN     "descriptionUz" TEXT NOT NULL,
ADD COLUMN     "titleEn" TEXT,
ADD COLUMN     "titleRu" TEXT,
ADD COLUMN     "titleUz" TEXT;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "description",
DROP COLUMN "name",
ADD COLUMN     "descriptionEn" TEXT NOT NULL,
ADD COLUMN     "descriptionRu" TEXT NOT NULL,
ADD COLUMN     "descriptionUz" TEXT NOT NULL,
ADD COLUMN     "nameEn" TEXT NOT NULL,
ADD COLUMN     "nameRu" TEXT NOT NULL,
ADD COLUMN     "nameUz" TEXT NOT NULL;
