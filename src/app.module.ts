import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './models/booking.model';
import { Invitation } from './models/invitation.model';
import { Offece } from './models/office.model';
import { Room } from './models/room.model';
import { Schedule } from './models/schedule.model';
import { User } from './models/user.model';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.${process.env.NODE_ENV}.env`,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.ELEFANT_HOST,
      port: Number(process.env.ELEFANT_PORT),
      username: process.env.ELEFANT_USER,
      password: process.env.ELEFANT_PASSWORD,
      database: process.env.ELEFANT_DB,
      entities: [User, Booking, Invitation, Schedule, Room, Offece],
      synchronize: false,
    }),
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
