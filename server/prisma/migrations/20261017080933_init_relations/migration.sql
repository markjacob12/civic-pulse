-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('RESIDENT', 'ADMIN', 'OFFICIAL');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "full_legal_name" VARCHAR(255) NOT NULL,
    "email_address" VARCHAR(255) NOT NULL,
    "mobile_number" VARCHAR(50) NOT NULL,
    "neighborhood_sector" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "role" "UserRole" NOT NULL DEFAULT 'RESIDENT',

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "announcement" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "announcement_title" VARCHAR(255) NOT NULL,
    "category" VARCHAR(255) NOT NULL,
    "advisory_priority" VARCHAR(255) NOT NULL,
    "executive_summary" VARCHAR(255) NOT NULL,
    "full_article" TEXT NOT NULL,
    "cover_banner_url" TEXT,
    "status" VARCHAR(50) NOT NULL DEFAULT 'Published',
    "user_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "announcement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "communityevents" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "eventtitle" VARCHAR(255) NOT NULL,
    "community_event_date" DATE NOT NULL,
    "community_event_time" TIME(6) NOT NULL,
    "location_or_venue" VARCHAR(255) NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "organizer" VARCHAR(50) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "community_event_banner_url" TEXT,
    "user_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "communityevents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_address_key" ON "users"("email_address");

-- CreateIndex
CREATE UNIQUE INDEX "users_mobile_number_key" ON "users"("mobile_number");

-- AddForeignKey
ALTER TABLE "announcement" ADD CONSTRAINT "announcement_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "communityevents" ADD CONSTRAINT "communityevents_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
