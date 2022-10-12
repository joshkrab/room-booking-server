import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Booking } from './booking.entity';
import { Office } from './office.entity';

@Entity('rooms')
export class Room {
  @PrimaryGeneratedColumn()
  roomId: number;

  @Column()
  name: string;

  @Column()
  floor: number;

  @Column()
  capasity: number;

  @ManyToOne(() => Office, (office) => office.rooms)
  @JoinColumn({ name: 'officeId(FK)' })
  officeId: Office;

  @OneToMany(() => Booking, (booking) => booking.roomId)
  bookings: Booking[];
}
