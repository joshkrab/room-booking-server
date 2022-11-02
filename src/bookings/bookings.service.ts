import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Invitation } from 'src/entities/invitation.entity';
import { Repository } from 'typeorm';
import { BookingDto } from './dto/createBooking.dto';
import { RecurringBookingDto } from './dto/createRecurringBooking.dto';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { UsersService } from 'src/users/users.service';
import { DatePeriodBookingsDto } from './dto/datePeriodBookingsdto';
import { UserBookingsDto } from './dto/userBookings.dto';

const moment = extendMoment(Moment);

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private repository: Repository<Booking>,
    @InjectRepository(Invitation)
    private inviteRepository: Repository<Invitation>,
    private userService: UsersService,
  ) {}

  async addBooking(dto: BookingDto, id: number): Promise<Booking> {
    const user = await this.userService.getUserById(id);

    if (!user) {
      throw new HttpException(`User ID not found`, HttpStatus.FORBIDDEN);
    }

    const newBooking = await this.repository.save({
      ...dto,
      creatorId_FK: user.userId,
      room_FK: dto.roomId,
    });

    await this.inviteRepository.save({
      bookingId: newBooking.bookingId,
      userId: newBooking.creatorId_FK,
    });

    return newBooking;
  }

  async addRecurringBooking(
    dto: RecurringBookingDto,
    id: number,
  ): Promise<any> {
    const user = await this.userService.getUserById(id);

    if (!user) {
      throw new HttpException('User ID not found', HttpStatus.FORBIDDEN);
    }

    const startDay = moment(dto.startDate, 'YYYY-MM-DD');
    const endDate = moment(dto.endDate, 'YYYY-MM-DD');

    const range = moment.range(startDay, endDate);

    const days = Array.from(range.by('days')).map((d) =>
      d.format('YYYY-MM-DD'),
    );
    if (!days.length) {
      throw new HttpException(`${range}`, HttpStatus.BAD_REQUEST);
    }

    let result: Booking[] = [];

    for (const day of days) {
      if (dto.daysOfWeek.includes(new Date(day).getDay())) {
        const oneBooking: BookingDto = {
          title: dto.title,
          description: dto.description,
          roomId: dto.roomId,
          startDateTime: `${day}T${dto.startTime}`,
          endDateTime: `${day}T${dto.endTime}`,
          isRecurring: true,
        };

        const booking = await this.addBooking(oneBooking, id);
        result = [...result, booking];
      }
    }
    return result;
  }

  async getBookingsByDate(
    roomId: number,
    startDate: string,
    endDate: string,
  ): Promise<DatePeriodBookingsDto> {
    const query = await this.repository
      .createQueryBuilder('bookings')
      .where('bookings.startDateTime >= ' + startDate)
      .andWhere('bookings.startDateTime <= ' + endDate)
      .andWhere('bookings.room_FK = ' + roomId)
      .getMany();

    return {
      period: {
        startDate: startDate,
        endDate: endDate,
      },
      bookings: query,
    };
  }

  async getBookingsByUserId(
    id: number,
    page: number,
    limit: number,
  ): Promise<UserBookingsDto> {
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
      .where('invitations.invitedId_FK = ' + id)
      .orderBy('bookings.startDateTime')
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    const totalCount = await this.repository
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
      .where('invitations.invitedId_FK = ' + id)
      .orderBy('bookings.startDateTime')
      .getCount();

    return {
      bookings: query,
      page: page,
      limit: limit,
      totalCount: totalCount,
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
