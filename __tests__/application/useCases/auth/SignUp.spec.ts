import type { IHashService } from '@application/interfaces/crypto/IHashService.js';
import { SignUp } from '@application/useCases/auth/SignUp.js';
import { EmailAlreadyInUseError } from '@domain/errors/EmailAlreadyExistsError.js';
import type { IUserRepository } from '@domain/repositories/IUserRepository.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mock } from 'vitest-mock-extended';

import { makeFakeUser } from './factories/makeFakeUser.js';
import { makeParamsSignUp } from './factories/makeParamsSignUp.js';

const repositoryMock = mock<IUserRepository>();
const hashServiceMock = mock<IHashService>();

describe('SignUp', () => {
  let sut: SignUp;

  beforeEach(() => {
    vi.clearAllMocks();
    sut = new SignUp(repositoryMock, hashServiceMock);
  });

  const user = makeFakeUser();

  it('should create user as organization owner when email does not exist', async () => {
    const params = makeParamsSignUp();

    repositoryMock.findByEmail.mockResolvedValue(null);
    hashServiceMock.hash.mockResolvedValue('hashed-password');
    repositoryMock.createUserAsOrganizationOwner.mockResolvedValue(user);

    const result = await sut.execute(params);

    expect(repositoryMock.findByEmail).toHaveBeenCalledOnce();
    expect(repositoryMock.findByEmail).toHaveBeenCalledWith(params.user.email);

    expect(hashServiceMock.hash).toHaveBeenCalledOnce();
    expect(hashServiceMock.hash).toHaveBeenCalledWith(params.user.password);

    expect(repositoryMock.createUserAsOrganizationOwner).toHaveBeenCalledOnce();
    expect(repositoryMock.createUserAsOrganizationOwner).toHaveBeenCalledWith(
      params.organization.name,
      {
        email: params.user.email,
        name: params.user.name,
        password: 'hashed-password'
      }
    );

    expect(result).toBeDefined();
  });

  it('should throw EmailAlreadyInUseError when email already exists', async () => {
    const params = makeParamsSignUp();

    repositoryMock.findByEmail.mockResolvedValue({ id: user.id, password: user.password });

    await expect(sut.execute(params)).rejects.toBeInstanceOf(EmailAlreadyInUseError);

    expect(hashServiceMock.hash).not.toHaveBeenCalled();
    expect(repositoryMock.createUserAsOrganizationOwner).not.toHaveBeenCalled();
  });

  it('should propagate repository error from findByEmail', async () => {
    const params = makeParamsSignUp();

    repositoryMock.findByEmail.mockRejectedValue(new Error('repo error'));

    await expect(sut.execute(params)).rejects.toThrow('repo error');
  });

  it('should propagate hash service error', async () => {
    const params = makeParamsSignUp();

    repositoryMock.findByEmail.mockResolvedValue(null);
    hashServiceMock.hash.mockRejectedValue(new Error('hash error'));

    await expect(sut.execute(params)).rejects.toThrow('hash error');
  });

  it('should propagate repository error from createUserAsOrganizationOwner', async () => {
    const params = makeParamsSignUp();

    repositoryMock.findByEmail.mockResolvedValue(null);
    hashServiceMock.hash.mockResolvedValue('hashed-password');
    repositoryMock.createUserAsOrganizationOwner.mockRejectedValue(new Error('create error'));

    await expect(sut.execute(params)).rejects.toThrow('create error');
  });
});