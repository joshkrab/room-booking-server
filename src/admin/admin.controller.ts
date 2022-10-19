import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { User } from 'src/entities/user.entity';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
    constructor(private adminService: AdminService) {}

  @Post()
  @UsePipes(ValidationPipe)
  async create(@Body() dto: CreateUserDto): Promise<User> {
    return await this.adminService.createUser(dto);
  }
}
