import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsPositive } from 'class-validator';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    example: '2',
  })
  @IsOptional()
  @IsPositive()
  limit: number;

  @ApiPropertyOptional({
    example: '1',
  })
  @IsOptional()
  @IsPositive()
  page: number;
}
