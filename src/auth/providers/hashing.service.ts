import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashingService {
  abstract createHash(data: string | Buffer): Promise<string>;
  abstract matchHash(
    data: string | Buffer,
    encryptedString: string,
  ): Promise<boolean>;
}
