import { Entity, Column } from 'typeorm';

// For make table in DB we add decorator:

@Entity('users')
export class User {
  // We make the fields below in columns:
  @Column()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  banned: boolean;

  @Column()
  banReason: string;
}
