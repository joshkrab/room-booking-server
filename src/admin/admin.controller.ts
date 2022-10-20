import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { User } from 'src/entities/user.entity';
import { EmailValidationPipe } from 'src/pipes/validation.pipe';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
    constructor(private adminService: AdminService) {}

  @Post()
  async create(@Body(EmailValidationPipe) dto: CreateUserDto[]): Promise<User[]> {
    return await this.adminService.createUser(dto);
  }
}
