import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1700000000000 implements MigrationInterface {
  name = 'InitialMigration1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create users table
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "email" character varying(255) NOT NULL,
        "username" character varying(50) NOT NULL,
        "password_hash" character varying(255) NOT NULL,
        "display_name" character varying(100),
        "bio" text,
        "profile_picture" character varying(255),
        "email_verified" boolean NOT NULL DEFAULT false,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "UQ_users_username" UNIQUE ("username"),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id")
      )
    `);

    // Create collections table
    await queryRunner.query(`
      CREATE TYPE "collections_privacy_enum" AS ENUM('private', 'shared', 'public')
    `);
    
    await queryRunner.query(`
      CREATE TABLE "collections" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "user_id" uuid NOT NULL,
        "name" character varying(255) NOT NULL,
        "description" text,
        "cover_image" character varying(255),
        "privacy" "collections_privacy_enum" NOT NULL DEFAULT 'private',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_collections_id" PRIMARY KEY ("id")
      )
    `);

    // Create links table
    await queryRunner.query(`
      CREATE TYPE "links_privacy_override_enum" AS ENUM('show', 'hide')
    `);
    
    await queryRunner.query(`
      CREATE TABLE "links" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "collection_id" uuid NOT NULL,
        "url" text NOT NULL,
        "title" character varying(500) NOT NULL,
        "description" text,
        "favicon" character varying(255),
        "preview_image" character varying(255),
        "domain" character varying(255),
        "tags" json,
        "privacy_override" "links_privacy_override_enum",
        "position" integer NOT NULL DEFAULT 0,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_links_id" PRIMARY KEY ("id")
      )
    `);

    // Create shares table
    await queryRunner.query(`
      CREATE TYPE "shares_permission_enum" AS ENUM('view', 'edit')
    `);
    
    await queryRunner.query(`
      CREATE TABLE "shares" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "collection_id" uuid NOT NULL,
        "shared_by" uuid NOT NULL,
        "shared_with" uuid NOT NULL,
        "permission" "shares_permission_enum" NOT NULL DEFAULT 'view',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_shares_id" PRIMARY KEY ("id")
      )
    `);

    // Create public_links table
    await queryRunner.query(`
      CREATE TABLE "public_links" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "collection_id" uuid NOT NULL,
        "short_id" character varying(10) NOT NULL,
        "expires_at" TIMESTAMP,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_public_links_short_id" UNIQUE ("short_id"),
        CONSTRAINT "PK_public_links_id" PRIMARY KEY ("id")
      )
    `);

    // Add foreign key constraints
    await queryRunner.query(`
      ALTER TABLE "collections" 
      ADD CONSTRAINT "FK_collections_user_id" 
      FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "links" 
      ADD CONSTRAINT "FK_links_collection_id" 
      FOREIGN KEY ("collection_id") REFERENCES "collections"("id") ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "shares" 
      ADD CONSTRAINT "FK_shares_collection_id" 
      FOREIGN KEY ("collection_id") REFERENCES "collections"("id") ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "shares" 
      ADD CONSTRAINT "FK_shares_shared_by" 
      FOREIGN KEY ("shared_by") REFERENCES "users"("id") ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "shares" 
      ADD CONSTRAINT "FK_shares_shared_with" 
      FOREIGN KEY ("shared_with") REFERENCES "users"("id") ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "public_links" 
      ADD CONSTRAINT "FK_public_links_collection_id" 
      FOREIGN KEY ("collection_id") REFERENCES "collections"("id") ON DELETE CASCADE
    `);

    // Create indexes for better performance
    await queryRunner.query(`CREATE INDEX "IDX_collections_user_id" ON "collections" ("user_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_collections_privacy" ON "collections" ("privacy")`);
    await queryRunner.query(`CREATE INDEX "IDX_links_collection_id" ON "links" ("collection_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_links_position" ON "links" ("collection_id", "position")`);
    await queryRunner.query(`CREATE INDEX "IDX_shares_collection_id" ON "shares" ("collection_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_shares_shared_with" ON "shares" ("shared_with")`);
    await queryRunner.query(`CREATE INDEX "IDX_public_links_short_id" ON "public_links" ("short_id")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes
    await queryRunner.query(`DROP INDEX "IDX_public_links_short_id"`);
    await queryRunner.query(`DROP INDEX "IDX_shares_shared_with"`);
    await queryRunner.query(`DROP INDEX "IDX_shares_collection_id"`);
    await queryRunner.query(`DROP INDEX "IDX_links_position"`);
    await queryRunner.query(`DROP INDEX "IDX_links_collection_id"`);
    await queryRunner.query(`DROP INDEX "IDX_collections_privacy"`);
    await queryRunner.query(`DROP INDEX "IDX_collections_user_id"`);

    // Drop foreign key constraints
    await queryRunner.query(`ALTER TABLE "public_links" DROP CONSTRAINT "FK_public_links_collection_id"`);
    await queryRunner.query(`ALTER TABLE "shares" DROP CONSTRAINT "FK_shares_shared_with"`);
    await queryRunner.query(`ALTER TABLE "shares" DROP CONSTRAINT "FK_shares_shared_by"`);
    await queryRunner.query(`ALTER TABLE "shares" DROP CONSTRAINT "FK_shares_collection_id"`);
    await queryRunner.query(`ALTER TABLE "links" DROP CONSTRAINT "FK_links_collection_id"`);
    await queryRunner.query(`ALTER TABLE "collections" DROP CONSTRAINT "FK_collections_user_id"`);

    // Drop tables
    await queryRunner.query(`DROP TABLE "public_links"`);
    await queryRunner.query(`DROP TABLE "shares"`);
    await queryRunner.query(`DROP TABLE "links"`);
    await queryRunner.query(`DROP TABLE "collections"`);
    await queryRunner.query(`DROP TABLE "users"`);

    // Drop enums
    await queryRunner.query(`DROP TYPE "shares_permission_enum"`);
    await queryRunner.query(`DROP TYPE "links_privacy_override_enum"`);
    await queryRunner.query(`DROP TYPE "collections_privacy_enum"`);
  }
}