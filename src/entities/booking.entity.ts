import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  bookingsId: number;

  @Column()
  title: string;

  @Column()
  startTime: string;

  @Column()
  endTime: string;

  @Column()
  description: string;

  @Column()
  phoneNumber: string;

  @Column()
  dduration: string;

  @Column()
  userId: number;

  @Column()
  scheduleId: number;

  @Column()
  roomId: number;
}
