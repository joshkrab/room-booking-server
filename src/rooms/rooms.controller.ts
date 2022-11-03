import { Controller, Get, Post, Body, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @UsePipes(ValidationPipe)
  async create(@Body() createRoomDto: CreateRoomDto) {
    return await this.roomsService.create(createRoomDto);
  }

  @Get()
  async getRoomByOfficeIdAndInterval(
    @Query('officeId') officeId: number,
    @Query('soonestBookingsDays') soonestBookingsDays: number,
  ) {
    return this.roomsService.getRoomByOfficeIdAndInterval(
      officeId,
      soonestBookingsDays,
    );
  }
}
