import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_pia_services_category" AS ENUM('Residential', 'Commercial', 'Architecture', 'Consultancy', 'Hospitality', 'Exterior', 'Furniture');
  EXCEPTION
    WHEN duplicate_object THEN null;
  END $$;

  CREATE TABLE IF NOT EXISTS "pia_services_legacy_slugs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "pia_services_advantages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_class" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "pia_services_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"duration" varchar,
  	"desc" varchar NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "pia_services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "pia_services_seo_keywords" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"keyword" varchar
  );

  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "slug" varchar NOT NULL;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "parent_id" integer;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "category" "enum_pia_services_category";
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "hero_title" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "h2_title" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "subtitle" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "icon_class" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "card_image_id" integer;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "card_image_fallback" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "main_image_id" integer;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "main_image_fallback" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "form_option_label" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "specs_timeline" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "specs_design_rate" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "specs_rebate" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "specs_scope" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "seo_meta_title" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "seo_meta_description" varchar;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "seo_og_image_id" integer;
  ALTER TABLE "pia_services" ADD COLUMN IF NOT EXISTS "seo_service_type" varchar;

  DO $$ BEGIN
    ALTER TABLE "pia_services_legacy_slugs" ADD CONSTRAINT "pia_services_legacy_slugs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pia_services"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services_advantages" ADD CONSTRAINT "pia_services_advantages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pia_services"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services_process_steps" ADD CONSTRAINT "pia_services_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pia_services"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services_faqs" ADD CONSTRAINT "pia_services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pia_services"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services_seo_keywords" ADD CONSTRAINT "pia_services_seo_keywords_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pia_services"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;

  CREATE INDEX IF NOT EXISTS "pia_services_legacy_slugs_order_idx" ON "pia_services_legacy_slugs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pia_services_legacy_slugs_parent_id_idx" ON "pia_services_legacy_slugs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pia_services_advantages_order_idx" ON "pia_services_advantages" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pia_services_advantages_parent_id_idx" ON "pia_services_advantages" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pia_services_process_steps_order_idx" ON "pia_services_process_steps" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pia_services_process_steps_parent_id_idx" ON "pia_services_process_steps" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pia_services_faqs_order_idx" ON "pia_services_faqs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pia_services_faqs_parent_id_idx" ON "pia_services_faqs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pia_services_seo_keywords_order_idx" ON "pia_services_seo_keywords" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pia_services_seo_keywords_parent_id_idx" ON "pia_services_seo_keywords" USING btree ("_parent_id");

  DO $$ BEGIN
    ALTER TABLE "pia_services" ADD CONSTRAINT "pia_services_parent_id_pia_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pia_services"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services" ADD CONSTRAINT "pia_services_card_image_id_pia_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."pia_media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services" ADD CONSTRAINT "pia_services_main_image_id_pia_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."pia_media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN
    ALTER TABLE "pia_services" ADD CONSTRAINT "pia_services_seo_og_image_id_pia_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."pia_media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null; END $$;

  CREATE UNIQUE INDEX IF NOT EXISTS "pia_services_slug_idx" ON "pia_services" USING btree ("slug");
  CREATE INDEX IF NOT EXISTS "pia_services_parent_idx" ON "pia_services" USING btree ("parent_id");
  CREATE INDEX IF NOT EXISTS "pia_services_card_image_idx" ON "pia_services" USING btree ("card_image_id");
  CREATE INDEX IF NOT EXISTS "pia_services_main_image_idx" ON "pia_services" USING btree ("main_image_id");
  CREATE INDEX IF NOT EXISTS "pia_services_seo_seo_og_image_idx" ON "pia_services" USING btree ("seo_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pia_services_legacy_slugs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pia_services_advantages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pia_services_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pia_services_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pia_services_seo_keywords" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pia_services_legacy_slugs" CASCADE;
  DROP TABLE "pia_services_advantages" CASCADE;
  DROP TABLE "pia_services_process_steps" CASCADE;
  DROP TABLE "pia_services_faqs" CASCADE;
  DROP TABLE "pia_services_seo_keywords" CASCADE;
  ALTER TABLE "pia_services" DROP CONSTRAINT "pia_services_parent_id_pia_services_id_fk";
  
  ALTER TABLE "pia_services" DROP CONSTRAINT "pia_services_card_image_id_pia_media_id_fk";
  
  ALTER TABLE "pia_services" DROP CONSTRAINT "pia_services_main_image_id_pia_media_id_fk";
  
  ALTER TABLE "pia_services" DROP CONSTRAINT "pia_services_seo_og_image_id_pia_media_id_fk";
  
  DROP INDEX "pia_services_slug_idx";
  DROP INDEX "pia_services_parent_idx";
  DROP INDEX "pia_services_card_image_idx";
  DROP INDEX "pia_services_main_image_idx";
  DROP INDEX "pia_services_seo_seo_og_image_idx";
  ALTER TABLE "pia_services" DROP COLUMN "slug";
  ALTER TABLE "pia_services" DROP COLUMN "parent_id";
  ALTER TABLE "pia_services" DROP COLUMN "category";
  ALTER TABLE "pia_services" DROP COLUMN "hero_title";
  ALTER TABLE "pia_services" DROP COLUMN "h2_title";
  ALTER TABLE "pia_services" DROP COLUMN "subtitle";
  ALTER TABLE "pia_services" DROP COLUMN "icon_class";
  ALTER TABLE "pia_services" DROP COLUMN "card_image_id";
  ALTER TABLE "pia_services" DROP COLUMN "card_image_fallback";
  ALTER TABLE "pia_services" DROP COLUMN "main_image_id";
  ALTER TABLE "pia_services" DROP COLUMN "main_image_fallback";
  ALTER TABLE "pia_services" DROP COLUMN "form_option_label";
  ALTER TABLE "pia_services" DROP COLUMN "specs_timeline";
  ALTER TABLE "pia_services" DROP COLUMN "specs_design_rate";
  ALTER TABLE "pia_services" DROP COLUMN "specs_rebate";
  ALTER TABLE "pia_services" DROP COLUMN "specs_scope";
  ALTER TABLE "pia_services" DROP COLUMN "seo_meta_title";
  ALTER TABLE "pia_services" DROP COLUMN "seo_meta_description";
  ALTER TABLE "pia_services" DROP COLUMN "seo_og_image_id";
  ALTER TABLE "pia_services" DROP COLUMN "seo_service_type";
  DROP TYPE "public"."enum_pia_services_category";`)
}
