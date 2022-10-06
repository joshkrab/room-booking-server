import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn()
  scheduleId: number;

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  @Column()
  days: string;
}
