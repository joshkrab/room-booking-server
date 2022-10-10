import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { BookingDto } from './dto/booking.dto';

@Injectable()
export class BookingsService {
  // Conect model:
  constructor(
    @InjectRepository(Booking)
    private repository: Repository<Booking>,
  ) {}

  async addBooking(dto: BookingDto, user: User): Promise<Booking> {
    const newBooking = await this.repository.save({
      title: dto.title,
      description: dto.description,
    });

    user.bookings = [newBooking, ...user.bookings];
    await user.save();

    return newBooking;
  }
}
