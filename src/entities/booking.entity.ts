import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  BaseEntity,
} from 'typeorm';
import { User } from './user.entity';

@Entity('bookings')
export class Booking extends BaseEntity {
  @PrimaryGeneratedColumn()
  bookingsId: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ nullable: true })
  startTime: string;

  @Column({ nullable: true })
  endTime: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  duration: string;

  @Column({ nullable: true })
  scheduleId: number;

  @Column({ nullable: true })
  roomId: number;

  @ManyToOne(() => User, (user) => user.bookings)
  userId: User;
}
