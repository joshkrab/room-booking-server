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
} from '@nestjs/common';
import { AuthGuardPayload } from 'src/auth/auth.guard';
import { Booking } from 'src/entities/booking.entity';
import { UsersService } from 'src/users/users.service';
import { BookingsService } from './bookings.service';
import { oneBookingDto } from './dto/createOneBooking.dto';

@Controller('bookings')
export class BookingsController {
  constructor(
    private bookingService: BookingsService,
    private userService: UsersService,
  ) {}

  @UseGuards(AuthGuardPayload)
  @Get('own')
  async getBookingByUserId(@Req() req: any): Promise<Booking[]> {
    return this.bookingService.getBookingByUserId(req.user.id);
  }

  @Get('/:id')
  async getBookingById(@Param('id', ParseIntPipe) id: number) {
    return this.bookingService.getBookingById(id);
  }

  @UseGuards(AuthGuardPayload)
  @Post('one-time')
  @UsePipes(ValidationPipe)
  async create(@Body() dto: oneBookingDto, @Req() req: any): Promise<Booking> {
    const user = await this.userService.getUserById(req.user.id);
    if (user) {
      return await this.bookingService.addBooking(dto, user);
    }
    throw new HttpException('User not found', HttpStatus.NOT_FOUND);
  }
}
