import type { IHashService } from '@application/interfaces/crypto/IHashService.js';
import { SignIn } from '@application/useCases/auth/SignIn.js';
import type { IUserRepository } from '@domain/repositories/IUserRepository.js';
import { beforeEach, describe, expect, it } from 'vitest';
import { mock } from 'vitest-mock-extended';

import { makeFakeUser } from './factories/makeFakeUser.js';

const repositoryMock = mock<IUserRepository>();
const hashServiceMock = mock<IHashService>();

describe('SignIn', () => {
  let sut: SignIn;

  const user = makeFakeUser();
  const dummieParams = { email: user.email, password: user.password };

  beforeEach(() => {
    sut = new SignIn(repositoryMock, hashServiceMock);
  });

  it('should return user id when credentials are valid', async () => {
    const dummieUserResult = { id: user.id, password: user.password };

    repositoryMock.findByEmail.mockResolvedValue(dummieUserResult);
    hashServiceMock.compare.mockResolvedValue(true);

    const result = await sut.execute(dummieParams);

    expect(hashServiceMock.compare).toHaveBeenCalledOnce();
    expect(hashServiceMock.compare).toHaveBeenCalledWith(user.password, user.password);

    expect(repositoryMock.findByEmail).toHaveBeenCalledOnce();
    expect(repositoryMock.findByEmail).toHaveBeenCalledWith(user.email);

    expect(result).toEqual(user.id);
  });

  it('should not call compare when user does not exist', async () => {
    repositoryMock.findByEmail.mockResolvedValue(null);

    const executePromise = sut.execute({ email: user.email, password: user.password });

    await expect(executePromise).rejects.toThrow(new Error('Invalid credentials.'));
    expect(hashServiceMock.compare).not.toHaveBeenCalledOnce();
  });

  it('should throw error when user is not found', async () => {
    repositoryMock.findByEmail.mockResolvedValue(null);

    const executePromise = sut.execute({ email: user.email, password: user.password });

    await expect(executePromise).rejects.toThrow(new Error('Invalid credentials.'));
  });

  it('should throw error when password is invalid', async () => {
    hashServiceMock.compare.mockResolvedValue(false);

    const executePromise = sut.execute({ email: user.email, password: user.password });

    await expect(executePromise).rejects.toThrow(new Error('Invalid credentials.'));
  });
});