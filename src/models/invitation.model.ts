import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('invitations')
export class Invitation {
  @PrimaryGeneratedColumn()
  invitationId: number;

  @Column()
  ownerId: number;

  @Column()
  bookingId: number;

  @Column()
  invitedId: number;
}
