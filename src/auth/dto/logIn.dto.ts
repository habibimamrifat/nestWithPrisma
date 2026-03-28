import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LogInDto {
  @ApiProperty({
    example: 'habib@gmail.com',
  })
  @IsString()
  email: string;

  @ApiProperty({
    example: '123456',
  })
  @IsString()
  password: string;
}
