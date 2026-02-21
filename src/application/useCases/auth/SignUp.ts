import type { IHashService } from '@application/interfaces/crypto/IHashService.js';
import type { IUseCase } from '@application/interfaces/shared/IUseCase.js';
import { EmailAlreadyInUseError } from '@domain/errors/EmailAlreadyExistsError.js';
import type { IUserRepository } from '@domain/repositories/IUserRepository.js';
import { TOKENS } from '@infra/di/tokens.js';
import type { Organization, User } from '@prisma/client';
import { inject, injectable } from 'tsyringe';

export type SignUpParams = {
  user: Pick<User, 'name' | 'email' | 'password'>
  organization: Pick<Organization, 'name'>
}

@injectable()
export class SignUp implements IUseCase {
  constructor(
    @inject(TOKENS.UserRepository) private readonly userRepo: IUserRepository,
    @inject(TOKENS.HashService) private readonly hashService: IHashService
  ) { }

  async execute({ user, organization }: SignUpParams) {
    const userAlreadyExists = await this.userRepo.findByEmail(user.email);

    if (userAlreadyExists) {
      throw new EmailAlreadyInUseError();
    }

    const hashedPassword = await this.hashService.hash(user.password);

    const { id } = await this.userRepo.createUserAsOrganizationOwner(organization.name, {
      email: user.email,
      name: user.name,
      password: hashedPassword
    });

    return id;
  }
}