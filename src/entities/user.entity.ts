import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Invitation } from './invitation.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({
    comment: 'Auto inc',
  })
  userId: number;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: false })
  password: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  status: boolean;

  // @OneToMany(type => Invitation, project => project.student) projects: Project[])
  // invitationId: number;

  @Column({ nullable: true })
  roles: string;
}
