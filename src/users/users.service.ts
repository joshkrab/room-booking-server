import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  // Conect our model:
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  // We accept dto object with type CreateUserDto
  async addUser(dto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.userRepository.save({
      ...dto,
      password: hashedPassword,
    });

    return user;
  }
}
