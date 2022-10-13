import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  BaseEntity,
} from 'typeorm';
import { Booking } from './booking.entity';
import { Invitation } from './invitation.entity';

enum Roles {
  user = 'user',
  admin = 'admin',
  guest = 'guest',
}

enum Status {
  pending = 'pending',
  approved = 'approved',
  rejected = 'rejected',
}

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn({
    comment: 'Auto inc',
  })
  userId: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column('enum', { enum: Status, nullable: true, default: Status.pending })
  status: Status;

  @Column('enum', { enum: Roles, nullable: true, default: Roles.guest })
  roles: Roles;

  @OneToMany(() => Booking, (booking) => booking.userId)
  bookings: Booking[];

  @OneToMany(() => Invitation, (invitation) => invitation.invitedId)
  invitations: Invitation[];
}
