import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('invitations')
export class Invitation {
  @PrimaryGeneratedColumn()
  invitationId: number;

  @Column()
  ownerId: number;

  @Column()
  bookingId: number;

  @ManyToOne(() => User, (user) => user.invitions)
  invitedId: User;
}
