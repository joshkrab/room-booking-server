import { IsInt, IsNotEmpty, IsString, Length } from 'class-validator';

export class oneBookingDto {
  @IsNotEmpty()
  @IsString({ message: 'Must be a string' })
  @Length(4, 40, { message: 'Min 4, Max 40 characters!' })
  title: string;

  @IsNotEmpty()
  @IsString({ message: 'Must be a string' })
  @Length(4, 200, { message: 'Min 4, Max 200 characters!' })
  description: string;

  @IsNotEmpty()
  @IsInt()
  roomId: number;

  @IsNotEmpty()
  startDateTime: Date;

  @IsNotEmpty()
  endDateTime: Date;
}
