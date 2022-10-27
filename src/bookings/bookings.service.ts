import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { BookingDto } from './dto/booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private repository: Repository<Booking>,
  ) {}

  async addBooking(dto: BookingDto, user: User): Promise<Booking> {
    const newBooking = await this.repository.save({
      ...dto,
      user: user.userId,
    });

    user.bookings = [newBooking, ...user.bookings];
    await user.save();

    return newBooking;
  }

  async getBookingByUserId(id: number): Promise<Booking[] | null> {
    const booking = await this.repository.find({
      where: { user: id },
      relations: ['schedule', 'invitations'],
    });
    if (!booking) {
      throw new HttpException('Booking not found', HttpStatus.NOT_FOUND);
    }
    return booking;
  }

  async getBookingById(id: number): Promise<Booking | null> {
    const booking = await this.repository.findOne({
      where: { bookingId: id },
      relations: ['schedule', 'invitations', 'user', 'roomId'],
    });
    if (!booking) {
      throw new HttpException('Booking not found', HttpStatus.NOT_FOUND);
    }
    return booking;
  }
}
