import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Invitation } from 'src/entities/invitation.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { oneBookingDto } from './dto/createOneBooking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private repository: Repository<Booking>,
    @InjectRepository(Invitation)
    private invitationRepository: Repository<Invitation>,
  ) {}

  async addBooking(dto: oneBookingDto, user: User): Promise<Booking> {
    const newBooking = await this.repository.save({
      ...dto,
      creatorId: user.userId,
    });

    user.bookings = [newBooking, ...user.bookings];
    await user.save();

    return newBooking;
  }

  async getBookingByUserId(id: number): Promise<any> {
    const bookings = await this.repository.find({
      where: { creatorId: id },
      relations: ['invitedIds', 'roomId'],
    });
    const invitations = await this.invitationRepository.find({
      where: { userId: id },
    });

    return {
      bookings: bookings,
      invitations: invitations,
    };
  }

  async getBookingById(id: number): Promise<Booking | null> {
    const booking = await this.repository.findOne({
      where: { bookingId: id },
      relations: ['invitedIds', 'creatorId', 'roomId'],
    });
    if (!booking) {
      throw new HttpException('Booking not found', HttpStatus.NOT_FOUND);
    }
    return booking;
  }
}
