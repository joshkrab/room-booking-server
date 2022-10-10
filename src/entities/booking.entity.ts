import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  BaseEntity,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Room } from './room.entity';
import { Schedule } from './schedule.entity';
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

  @ManyToOne(() => User, (user) => user.bookings)
  userId: User;

  @ManyToOne(() => Room, (room) => room.bookings)
  roomId: Room;

  @OneToOne(() => Schedule)
  @JoinColumn()
  scheduleId: Schedule;
}
