import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from 'src/users/users.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { AdminModule } from 'src/admin/admin.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtModule, JwtStrategy],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    JwtModule.register({
      secret: process.env.JWTSECRET,
      signOptions: {
        expiresIn: '24h',
      },
    }),
    UsersModule,
    PassportModule,
    AdminModule,
  ],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
