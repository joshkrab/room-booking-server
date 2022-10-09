import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('bookings')
export class Booking {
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
  dduration: string;

  @Column({ nullable: true })
  userId: number;

  @Column({ nullable: true })
  scheduleId: number;

  @Column({ nullable: true })
  roomId: number;
}
