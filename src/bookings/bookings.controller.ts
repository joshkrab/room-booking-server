import {
  Controller,
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Get,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { AuthGuardPayload } from 'src/auth/auth.guard';
import { Booking } from 'src/entities/booking.entity';
import { UsersService } from 'src/users/users.service';
import { BookingsService } from './bookings.service';
import { OneBookingDto } from './dto/createOneBooking.dto';
import { RecurringBookingDto } from './dto/createRecurringBooking.dto';

interface GetUserBookings {
  bookings: Booking[];
  page: number;
  limit: number;
  totalCount: number;
}

interface GetDateBookings {
  period: {
    startDate: string;
    endDate: string;
  };
  bookings: Booking[];
}

@Controller('bookings')
export class BookingsController {
  constructor(
    private bookingService: BookingsService,
    private userService: UsersService,
  ) {}

  @UseGuards(AuthGuardPayload)
  @Get('')
  async getBookingsByDate(
    @Query('roomId', ParseIntPipe) roomId: number,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ): Promise<GetDateBookings> {
    const bookings = await this.bookingService.getBookingsByDate(
      roomId,
      startDate,
      endDate,
    );

    return {
      period: {
        startDate: startDate,
        endDate: endDate,
      },
      bookings: bookings,
    };
  }

  @UseGuards(AuthGuardPayload)
  @Get('own')
  async getBookingsByUserId(
    @Req() req: any,
    @Query('page', ParseIntPipe) page: number,
    @Query('limit', ParseIntPipe) limit: number,
  ): Promise<GetUserBookings> {
    const bookings = await this.bookingService.getBookingsByUserId(
      req.user.id,
      page,
      limit,
    );
    const totalCount = await this.bookingService.getBookingsByUserId(
      req.user.id,
      1,
      0,
    );

    return {
      bookings: bookings,
      page: page,
      limit: limit,
      totalCount: totalCount.length,
    };
  }

  @Get('/:id')
  async getBookingById(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.getBookingById(id);
  }

  @UseGuards(AuthGuardPayload)
  @Post('one-time')
  @UsePipes(ValidationPipe)
  async createOne(
    @Body() dto: OneBookingDto,
    @Req() req: any,
  ): Promise<Booking> {
    const user = await this.userService.getUserById(req.user.id);
    if (user) {
      return await this.bookingService.addBooking(dto, user);
    }
    throw new HttpException('User not found', HttpStatus.NOT_FOUND);
  }

  @UseGuards(AuthGuardPayload)
  @Post('recurring')
  @UsePipes(ValidationPipe)
  async createRecurring(
    @Body() dto: RecurringBookingDto,
    @Req() req: any,
  ): Promise<any> {
    const user = await this.userService.getUserById(req.user.id);
    if (user) {
      return await this.bookingService.addBookings(dto, user);
    }
    throw new HttpException('User not found', HttpStatus.NOT_FOUND);
  }
}
