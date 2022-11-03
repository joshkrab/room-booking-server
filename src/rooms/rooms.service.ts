import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Room } from 'src/entities/room.entity';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { CreateRoomDto } from './dto/create-room.dto';
import * as moment from 'moment';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
  ) {}

  async create(createRoomDto: CreateRoomDto) {
    await this.roomRepository.save({
      ...createRoomDto,
      office_FK: createRoomDto.officeId,
    });
  }

  async getRoomByOfficeIdAndInterval(id: number, date: number) {
    const endDate = moment().add(date, 'days').toDate();
    return this.roomRepository.find({
      where: (qb: SelectQueryBuilder<Room>) => {
        qb.where({
          office_FK: id,
        })
          .andWhere('Room__bookings.endDateTime > current_timestamp')
          .andWhere('Room__bookings.endDateTime < :end', { end: endDate });
      },
      relations: ['bookings'],
    });
  }
}
