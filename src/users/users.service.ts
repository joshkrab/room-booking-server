import { HttpException, HttpStatus, Injectable} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { raw } from 'express';
import { Status, User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { SignUpUserDto } from './dto/signup-user-dto';
// import * as bcrypt from 'bcrypt';



@Injectable()
export class UsersService {
  // Conecting entity:
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) { }

  // We accept dto object with type CreateUserDto
  async changeUser(dto: SignUpUserDto) {
    const user = await this.userRepository.createQueryBuilder()
    .update({
        firstName: dto.firstName,
        lastName: dto.lastName,
        status: Status.approved
    })
    .where({
        email: dto.email
    })
    .returning('*')
    .execute()
    return user.raw[0];
  }

  async getUsersByEmail(email: string) {
    const user = await this.userRepository.findOne({where: {email}});
    return user;
  }

  async getUserById(id: number): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { userId: id },
      relations: ['bookings'],
    });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }
}
