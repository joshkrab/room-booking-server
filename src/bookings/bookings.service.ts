import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Repository } from 'typeorm';
import { BookingDto } from './dto/booking.dto';

@Injectable()
export class BookingsService {
  // Conect our model:
  constructor(
    @InjectRepository(Booking) private repository: Repository<Booking>,
  ) {}

  async addBooking(dto: BookingDto): Promise<Booking> {
    const booking = await this.repository.save(dto);

    return booking;
  }
}
