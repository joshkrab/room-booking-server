import { Controller, Post, Body, UsePipes, ValidationPipe, UseGuards, Get, Param, ParseIntPipe, } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { SignUpUserDto } from 'src/users/dto/signup-user-dto';
import { JwtAuthGuard } from './auth.jwt-auth.guard';
import { AuthService } from './auth.service';

   
@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}


    @UsePipes(ValidationPipe)
    @Post ('/signin')
    signin(@Body() UserDto: CreateUserDto) {
        return this.authService.signin(UserDto)
    }

    @UsePipes(ValidationPipe)
    @Post ('/signup')
    signup(@Body() UserDto: SignUpUserDto) {
        return this.authService.signup(UserDto)
    }

    @UseGuards(JwtAuthGuard)
    @Get('/:id')
    async getUserById(@Param('id', ParseIntPipe) id: number) {
      return this.authService.getUserById(id);
    }
}