import { Global, Module } from '@nestjs/common';
import { PaginationService } from './providers/pagination.service';

@Global()
@Module({
  providers: [PaginationService],
  exports: [PaginationService],
})
export class PaginationModule {}
