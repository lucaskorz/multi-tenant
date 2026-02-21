import type { IHashService } from '@application/interfaces/crypto/IHashService.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import type { IUserRepository } from '@domain/repositories/IUserRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import { inject, injectable } from 'tsyringe';

export type SignInParams = {
  email: string
  password: string
}

@injectable()
export class SignIn implements IUseCase {
  constructor(
    @inject(TOKENS.UserRepository) private readonly userRepo: IUserRepository,
    @inject(TOKENS.HashService) private readonly hashService: IHashService
  ) { }

  async execute({ email, password }: SignInParams) {
    const user = await this.userRepo.findByEmail(email);

    if (!user || !(await this.hashService.compare(password, user.password))) {
      throw new Error('Invalid credentials.');
    }

    return user.id;
  }
}