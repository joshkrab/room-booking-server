import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { Invitation } from './entities/invitation.entity';
import { Offece } from './entities/office.entity';
import { Room } from './entities/room.entity';
import { Schedule } from './entities/schedule.entity';
import { User } from './entities/user.entity';

const ormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.TYPEORM_HOST,
  port: Number(process.env.TYPEORM_PORT),
  username: process.env.TYPEORM_USERNAME,
  password: process.env.TYPEORM_PASSWORD,
  database: process.env.TYPEORM_DATABASE,
  entities: [User, Booking, Invitation, Schedule, Room, Offece],
  synchronize: true,
  migrations: [],
  migrationsTableName: process.env.TYPEORM_TABLE_NAME,
};
export default ormConfig;
