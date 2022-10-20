import { IsEmail, IsNotEmpty, IsString, Length, ValidateNested } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty()
  @IsEmail({}, { message: 'Not correct email' })
  @ValidateNested()
  readonly email: string;
}
