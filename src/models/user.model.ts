import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: boolean;

  @Column()
  password: number;

  @Column()
  phoneNumber: string;

  @Column()
  status: boolean;

  @Column()
  invitationId: number;

  @Column()
  roles: string;
}
