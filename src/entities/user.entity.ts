import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  BaseEntity,
} from 'typeorm';
import { Booking } from './booking.entity';
import { Invitation } from './invitation.entity';

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn({
    comment: 'Auto inc',
  })
  userId: number;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: false })
  password: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  status: boolean;

  @Column({ nullable: true })
  roles: string;

  @OneToMany(() => Booking, (booking) => booking.userId)
  bookings: Booking[];

  @OneToMany(() => Invitation, (invitation) => invitation.invitedId)
  invitions: Invitation[];
}
