import { Controller, Post, Body, UsePipes, ValidationPipe} from '@nestjs/common';
import { SignInUserDto } from 'src/users/dto/signin-user.dto';
import { SignUpUserDto } from 'src/users/dto/signup-user-dto';
import { AuthService } from './auth.service';

   
@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}


    @UsePipes(ValidationPipe)
    @Post ('/signin')
    signin(@Body() UserDto: SignInUserDto) {
        return this.authService.signin(UserDto)
    }

    @UsePipes(ValidationPipe)
    @Post ('/signup')
    signup(@Body() UserDto: SignUpUserDto) {
        return this.authService.signup(UserDto)
    }
}