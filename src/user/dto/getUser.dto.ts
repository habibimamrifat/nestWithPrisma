import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from 'src/common/pagination/pagination.dto';
import { ApiPropertyOptional, IntersectionType } from '@nestjs/swagger';

class GetUserBaseQuery {
  @ApiPropertyOptional({
    example: 'habib',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    example: 'habib@gmail.com',
  })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({
    example: 'ko, en',
  })
  @IsString()
  @IsOptional()
  lang?: string;
}

export class UserQueryDto extends IntersectionType(
  GetUserBaseQuery,
  PaginationQueryDto,
) {}
