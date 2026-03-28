import { Injectable } from '@nestjs/common';
import { HashingService } from './hashing.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class BcryptService implements HashingService {
  public async createHash(data: string | Buffer): Promise<string> {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(data, salt);

    return hashedPassword;
  }

  public async matchHash(
    data: string | Buffer,
    encryptedString: string,
  ): Promise<boolean> {
    return await bcrypt.compare(data, encryptedString);
  }
}
