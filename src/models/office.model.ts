import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('offices')
export class Offece {
  @PrimaryGeneratedColumn()
  officeId: number;

  @Column()
  name: string;
}
