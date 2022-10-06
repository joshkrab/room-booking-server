import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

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

  @Column()
  officeId: number;
}
