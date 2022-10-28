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
    private inviteRepository: Repository<Invitation>,
  ) {}

  async addBooking(dto: oneBookingDto, user: User): Promise<Booking> {
    const newBooking = await this.repository.save({
      ...dto,
      creatorId: user.userId,
    });

    await this.inviteRepository.save({
      bookingId: newBooking.bookingId,
      userId: newBooking.creatorId,
    });

    // console.log(newBooking);

    // user.bookings = [newBooking, ...user.bookings];
    // await user.save();

    return newBooking;
  }

  async getBookingByUserId(id: number): Promise<any> {
    const invitation = await this.inviteRepository.find({
      where: { userId: id },
      relations: ['bookingId'],
    });
    if (!invitation) {
      throw new HttpException('Bookings not found', HttpStatus.NOT_FOUND);
    }

    return {
      bookings: invitation,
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
