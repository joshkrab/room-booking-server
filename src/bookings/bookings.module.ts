import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from 'src/entities/booking.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [BookingsService],
  controllers: [BookingsController],
  imports: [TypeOrmModule.forFeature([Booking])],
  exports: [BookingsService],
})
export class BookingsModule {}
