import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Invitation } from 'src/entities/invitation.entity';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { OneBookingDto } from './dto/createOneBooking.dto';
import { RecurringBookingDto } from './dto/createRecurringBooking.dto';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import * as dayjs from 'dayjs';
import * as utc from 'dayjs/plugin/utc';
dayjs.extend(utc);
const moment = extendMoment(Moment);

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private repository: Repository<Booking>,
    @InjectRepository(Invitation)
    private inviteRepository: Repository<Invitation>,
  ) {}

  async addBooking(dto: OneBookingDto, user: User): Promise<Booking> {
    const newBooking = await this.repository.save({
      ...dto,
      creatorId_FK: user.userId,
      room_FK: dto.roomId,
    });

    await this.inviteRepository.save({
      bookingId: newBooking.bookingId,
      userId: newBooking.creatorId,
    });

    return newBooking;
  }

  async addBookings(dto: RecurringBookingDto, user: User): Promise<any> {
    const startDay = moment(dto.startDate, 'YYYY-MM-DD');
    const endDate = moment(dto.endDate, 'YYYY-MM-DD');

    const range = moment.range(startDay, endDate);
    console.log(range);

    const days = Array.from(range.by('days')).map((d) =>
      d.format('YYYY-MM-DD'),
    );
    if (!days.length) {
      throw new HttpException(`${range}`, HttpStatus.BAD_REQUEST);
    }
    console.log(days);
    let result: Booking[] = [];

    for (const day of days) {
      if (dto.daysOfWeek.includes(new Date(day).getDay())) {
        const oneBooking: OneBookingDto = {
          title: dto.title,
          description: dto.description,
          roomId: dto.roomId,
          startDateTime: `${day}T${dto.startTime}`,
          endDateTime: `${day}T${dto.endTime}`,
        };

        const booking = await this.addBooking(oneBooking, user);
        result = [...result, booking];
      }
    }
    return result;
  }

  async getBookingsByDate(
    roomId: number,
    startDate: string,
    endDate: string,
  ): Promise<Booking[]> {
    const query = await this.repository
      .createQueryBuilder('bookings')
      .where(`bookings.startDateTime >= ${startDate}`)
      .andWhere(`bookings.startDateTime <= ${endDate}`)
      .andWhere(`bookings.room_FK = ${roomId}`)
      .getMany();

    return query;
  }

  async getBookingsByUserId(
    id: number,
    page: number,
    limit: number,
  ): Promise<Booking[]> {
    const query = await this.repository
      .createQueryBuilder('bookings')
      .select([
        'bookings.bookingId',
        'bookings.title',
        'bookings.description',
        'bookings.startDateTime',
        'bookings.endDateTime',
        'bookings.isRecurring',
        'bookings.creatorId_FK',
        'bookings.room_FK',
      ])
      .innerJoin(
        'invitations',
        'invitations',
        'invitations.bookingId_FK = bookings.bookingId',
      )
      .where(`invitations.invitedId_FK = ${id}`)
      .orderBy('bookings.startDateTime')
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    return query;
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
