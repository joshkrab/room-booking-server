import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from 'src/entities/user.entity';
import { SignUpUserDto } from 'src/users/dto/signup-user-dto';
import { SignInUserDto } from 'src/users/dto/signin-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signin(UserDto: SignInUserDto) {
    const user = await this.validateUser(UserDto);
    return this.generateToken(user);
  }

  async signup(UserDto: SignUpUserDto) {
    let user = await this.userService.getUsersByEmail(UserDto.email);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    user = await this.userService.changeUser(UserDto);
    return this.generateToken(<User>user);
  }

  private generateToken(user: User) {
    const payload = {
      email: user.email,
      id: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    };
    return {
      token: this.jwtService.sign(payload),
    };
  }

  async validateUser(userDto: SignInUserDto) {
    const user = await this.userService.getUsersByEmail(userDto.email);
    if (user) {
      const passwordEquals = await bcrypt.compare(
        userDto.password,
        user.password,
      );
      if (user && passwordEquals) {
        return user;
      }
    }
    throw new UnauthorizedException();
  }

  async getUserById(id: number): Promise<User | null> {
    const user = await this.userService.getUserById(id);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }
}
