import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
// import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  // Conecting entity:
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async addUser(dto: CreateUserDto): Promise<User> {
    // const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.userRepository.save(dto);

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
