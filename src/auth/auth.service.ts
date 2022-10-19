import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from 'src/entities/user.entity';

@Injectable()
export class AuthService {

    constructor(private userService: UsersService, private jwtService: JwtService) { }

    async signin(UserDto: CreateUserDto) {
        const user = await this.validateUser(UserDto)
        return this.generateToken(user);
    }

    async signup(UserDto: CreateUserDto) {
        const guest = await this.userService.getUsersByEmail(UserDto.email);
        if (guest) {
            throw new HttpException("User with this email already exists", HttpStatus.BAD_REQUEST)
        }
        const hashPassword = await bcrypt.hash(UserDto.password, 5);
        const user = await this.userService.addUser({ ...UserDto, password: hashPassword });
        return this.generateToken(user);
    }

    private generateToken(user: User) {
        const payload = { email: user.email, id: user.userId, firstName: user.firstName, lastName: user.lastName, role: user.role }
        return {
            token: this.jwtService.sign(payload)
        }
    }

    async validateUser(UserDto: CreateUserDto) {
        const user = await this.userService.getUsersByEmail(UserDto.email);
        if (user !== null) {
            const passwordEquals = await bcrypt.compare(UserDto.password, user.password);
            if (user && passwordEquals) {
                return user;
            }
        }
        throw new UnauthorizedException();
    }

    async getUserById(id: number): Promise<User | null> {
        const user = await this.userService.getUserById(id)
        if (!user) {
            throw new HttpException('User not found', HttpStatus.NOT_FOUND);
        }
        return user;
    }
}
