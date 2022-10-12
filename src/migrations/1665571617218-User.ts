import { MigrationInterface, QueryRunner } from 'typeorm';

export class User1665571617218 implements MigrationInterface {
  name = 'User1665571617218';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "offices" ("officeId" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_6a2f585862d12b608a657cad482" PRIMARY KEY ("officeId"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "rooms" ("roomId" SERIAL NOT NULL, "name" character varying NOT NULL, "floor" integer NOT NULL, "capasity" integer NOT NULL, "officeId(FK)" integer, CONSTRAINT "PK_31962cf242c2fdc6889493d9a99" PRIMARY KEY ("roomId"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "schedules" ("scheduleId" SERIAL NOT NULL, "startDate" character varying NOT NULL, "endDate" character varying NOT NULL, "days" character varying NOT NULL, CONSTRAINT "PK_be0de31e8aee28fcfa49498969e" PRIMARY KEY ("scheduleId"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "invitations" ("invitationId" SERIAL NOT NULL, "ownerId" integer NOT NULL, "bookingId" integer NOT NULL, "invitedId(FK)" integer, CONSTRAINT "PK_dd664c5309d45631faac5b70b1b" PRIMARY KEY ("invitationId")); COMMENT ON COLUMN "invitations"."invitedId(FK)" IS 'Auto inc'`,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("userId" SERIAL NOT NULL, "firstName" character varying, "lastName" character varying, "email" character varying, "password" character varying NOT NULL, "phoneNumber" character varying, "status" boolean, "roles" character varying, CONSTRAINT "PK_8bf09ba754322ab9c22a215c919" PRIMARY KEY ("userId")); COMMENT ON COLUMN "users"."userId" IS 'Auto inc'`,
    );
    await queryRunner.query(
      `CREATE TABLE "bookings" ("bookingId" SERIAL NOT NULL, "title" character varying NOT NULL, "description" character varying NOT NULL, "startTime" character varying, "endTime" character varying, "phoneNumber" character varying, "duration" character varying, "userId_FK" integer, "roomId_FK" integer, "scheduleId_FK" integer, CONSTRAINT "REL_963d79ad09bc820852a3286271" UNIQUE ("scheduleId_FK"), CONSTRAINT "PK_35a5c2c23622676b102ccc3b113" PRIMARY KEY ("bookingId")); COMMENT ON COLUMN "bookings"."userId_FK" IS 'Auto inc'`,
    );
    await queryRunner.query(
      `ALTER TABLE "rooms" ADD CONSTRAINT "FK_ad1aff6cdf056be79779d6b25ef" FOREIGN KEY ("officeId(FK)") REFERENCES "offices"("officeId") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "invitations" ADD CONSTRAINT "FK_84c6932147f6780353c09bf35e4" FOREIGN KEY ("invitedId(FK)") REFERENCES "users"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookings" ADD CONSTRAINT "FK_66fb5edeea54c8cbc1b6939e17f" FOREIGN KEY ("userId_FK") REFERENCES "users"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookings" ADD CONSTRAINT "FK_e527a19df522343caefd22436f0" FOREIGN KEY ("roomId_FK") REFERENCES "rooms"("roomId") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookings" ADD CONSTRAINT "FK_963d79ad09bc820852a32862718" FOREIGN KEY ("scheduleId_FK") REFERENCES "schedules"("scheduleId") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookings" DROP CONSTRAINT "FK_963d79ad09bc820852a32862718"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookings" DROP CONSTRAINT "FK_e527a19df522343caefd22436f0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookings" DROP CONSTRAINT "FK_66fb5edeea54c8cbc1b6939e17f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "invitations" DROP CONSTRAINT "FK_84c6932147f6780353c09bf35e4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rooms" DROP CONSTRAINT "FK_ad1aff6cdf056be79779d6b25ef"`,
    );
    await queryRunner.query(`DROP TABLE "bookings"`);
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TABLE "invitations"`);
    await queryRunner.query(`DROP TABLE "schedules"`);
    await queryRunner.query(`DROP TABLE "rooms"`);
    await queryRunner.query(`DROP TABLE "offices"`);
  }
}
