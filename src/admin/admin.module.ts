import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  controllers: [AdminController],
  providers: [AdminService],
  imports: [TypeOrmModule.forFeature([User]), JwtModule,     
  ConfigModule.forRoot({
    isGlobal: true,
  }),
  JwtModule.register({
    secret: process.env.JWTSECRET
  })] 
})
export class AdminModule {}
