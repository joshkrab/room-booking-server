import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Invitation } from 'src/entities/invitation.entity';
import { Repository } from 'typeorm';
import { InvitationDto } from './dto/invitation.dto';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectRepository(Invitation)
    private repository: Repository<Invitation>,
  ) {}

  async addInvitation(
    dto: InvitationDto,
    booking: Booking,
  ): Promise<Invitation> {
    const newInvitation = await this.repository.save(dto);

    booking.invitedIds = [newInvitation.userId, ...booking.invitedIds];
    await booking.save();

    return newInvitation;
  }
}
