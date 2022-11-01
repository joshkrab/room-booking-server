import {MigrationInterface, QueryRunner} from "typeorm";

export class dateToString1667305569687 implements MigrationInterface {
    name = 'dateToString1667305569687'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" DROP COLUMN "startDateTime"`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD "startDateTime" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" DROP COLUMN "endDateTime"`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD "endDateTime" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" DROP COLUMN "endDateTime"`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD "endDateTime" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" DROP COLUMN "startDateTime"`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD "startDateTime" TIMESTAMP NOT NULL`);
    }

}
