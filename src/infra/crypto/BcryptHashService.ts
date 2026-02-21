import type { IHashService } from '@application/interfaces/crypto/IHashService.js';
import { compare,hash } from 'bcryptjs';

export class BcryptHashService implements IHashService {
  async hash(value: string) {
    return hash(value, 12);
  }

  async compare(value: string, hashed: string) {
    return compare(value, hashed);
  }
}