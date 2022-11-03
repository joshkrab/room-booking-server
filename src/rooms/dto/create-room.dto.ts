import { IsInt, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateRoomDto {
  @IsNotEmpty()
  @IsString({ message: 'Must be a string' })
  @Length(4, 40, { message: 'Min 4, Max 40 characters!' })
  name: string;

  @IsNotEmpty()
  @IsInt()
  floor: number;

  @IsNotEmpty()
  @IsInt()
  capacity: number;

  @IsNotEmpty()
  @IsInt()
  officeId: number;
}
