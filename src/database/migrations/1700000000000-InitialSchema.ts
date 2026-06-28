import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "categories" (
        "id"   SERIAL PRIMARY KEY,
        "name" VARCHAR(100) NOT NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "lawyers" (
        "id"         SERIAL PRIMARY KEY,
        "name"       VARCHAR(150) NOT NULL,
        "city"       VARCHAR(100),
        "rating"     FLOAT NOT NULL DEFAULT 0,
        "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "lawyer_categories" (
        "lawyer_id"   INTEGER NOT NULL REFERENCES "lawyers"("id") ON DELETE CASCADE,
        "category_id" INTEGER NOT NULL REFERENCES "categories"("id") ON DELETE CASCADE,
        PRIMARY KEY ("lawyer_id", "category_id")
      )
    `);

    await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "lead_status_enum" AS ENUM ('new', 'accepted', 'declined');
      EXCEPTION WHEN duplicate_object THEN NULL;
      END $$;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "leads" (
        "id"         SERIAL PRIMARY KEY,
        "client_id"  INTEGER NOT NULL,
        "lawyer_id"  INTEGER NOT NULL REFERENCES "lawyers"("id"),
        "brief_data" JSONB NOT NULL,
        "status"     "lead_status_enum" NOT NULL DEFAULT 'new',
        "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "chats" (
        "id"         SERIAL PRIMARY KEY,
        "lead_id"    INTEGER NOT NULL UNIQUE REFERENCES "leads"("id"),
        "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "chats"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "leads"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "lead_status_enum"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "lawyer_categories"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "lawyers"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "categories"`);
  }
}
