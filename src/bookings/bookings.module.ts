import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from 'src/entities/booking.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { UsersModule } from 'src/users/users.module';
import { UsersService } from 'src/users/users.service';
import { UsersController } from 'src/users/users.controller';
import { JwtService } from '@nestjs/jwt';

@Module({
  providers: [BookingsService, UsersService, JwtService],
  controllers: [BookingsController, UsersController],
  imports: [TypeOrmModule.forFeature([Booking, User]), UsersModule],
  exports: [BookingsService],
})
export class BookingsModule {}
