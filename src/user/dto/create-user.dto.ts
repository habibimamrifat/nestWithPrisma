import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'habib',
    type: String,
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'habib@gmail.com',
    type: String,
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'asokdfsd424',
    type: String,
  })
  @IsString()
  password: string;
}
