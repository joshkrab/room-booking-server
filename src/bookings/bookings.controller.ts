import {
  Controller,
  Post,
  Body,
  HttpCode,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { Booking } from 'src/entities/booking.entity';
import { BookingsService } from './bookings.service';
import { BookingDto } from './dto/booking.dto';

@Controller('booking')
export class BookingsController {
  constructor(private bookingService: BookingsService) {}

  @UsePipes(ValidationPipe)
  @Post()
  @HttpCode(200)
  async create(@Body() dto: BookingDto): Promise<Booking> {
    return await this.bookingService.addBooking(dto);
  }
}
