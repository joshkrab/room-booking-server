import {MigrationInterface, QueryRunner} from "typeorm";

export class bookingRemoveDuration1666972301511 implements MigrationInterface {
    name = 'bookingRemoveDuration1666972301511'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" DROP COLUMN "duration"`);
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "startDateTime" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "endDateTime" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "endDateTime" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" ALTER COLUMN "startDateTime" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "bookings" ADD "duration" character varying`);
    }

}
