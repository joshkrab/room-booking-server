import {
  Controller,
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { SignInUserDto } from 'src/users/dto/signin-user.dto';
import { SignUpUserDto } from 'src/users/dto/signup-user-dto';
import { AuthGuardPayload } from './auth.guard';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/changePassword.dto';
import { ResetPasswordDto } from './dto/resetPassword.dto';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @UsePipes(ValidationPipe)
  @Post('/signin')
  signin(@Body() userDto: SignInUserDto) {
    return this.authService.signin(userDto);
  }

  @UsePipes(ValidationPipe)
  @Post('/signup')
  signup(@Body() userDto: SignUpUserDto) {
    return this.authService.signup(userDto);
  }

  @UseGuards(AuthGuardPayload)
  @UsePipes(ValidationPipe)
  @Post('/auth/change-password')
  changePassword(@Body() dto: ChangePasswordDto): Promise<string> {
    return this.authService.changePassword(dto);
  }

  @UsePipes(ValidationPipe)
  @Post('/auth/reset-password')
  resetPassword(@Body() dto: ResetPasswordDto): Promise<string> {
    return this.authService.resetPassword(dto);
  }
}
