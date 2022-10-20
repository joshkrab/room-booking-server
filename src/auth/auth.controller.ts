import { Controller, Post, Body, UsePipes, ValidationPipe} from '@nestjs/common';
import { SignInUserDto } from 'src/users/dto/signin-user.dto';
import { SignUpUserDto } from 'src/users/dto/signup-user-dto';
import { AuthService } from './auth.service';

   
@Controller()
export class AuthController {

    constructor(private authService: AuthService) {}

    @UsePipes(ValidationPipe)
    @Post ('/signin')
    signin(@Body() userDto: SignInUserDto) {
        return this.authService.signin(userDto)
    }

    @UsePipes(ValidationPipe)
    @Post ('/signup')
    signup(@Body() userDto: SignUpUserDto) {
        return this.authService.signup(userDto)
    }
}