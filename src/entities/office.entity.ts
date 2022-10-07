import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('offices')
export class Office {
  @PrimaryGeneratedColumn()
  officeId: number;

  @Column()
  name: string;
}
