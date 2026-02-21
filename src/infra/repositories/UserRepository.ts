import { injectable } from 'tsyringe';

import type { User } from '../../domain/entities/User.js';
import type { IUserRepository, UserPersistence } from '../../domain/repositories/IUserRepository.js';
import { db } from '../../lib/db.js';

@injectable()
export class UserRepository implements IUserRepository {
  findAll(params: Partial<UserPersistence>): Promise<unknown> {
    return db.user.findMany({ where: { ...params } });
  }

  findById(id: string): Promise<unknown> {
    return db.user.findUnique({ where: { id } });
  }

  create(data: UserPersistence): Promise<unknown> {
    return db.user.create({ data });
  }

  update(id: string, data: Partial<UserPersistence>): Promise<unknown> {
    return db.user.update({ where: { id }, data });
  }

  delete(id: string): Promise<unknown> {
    return db.user.delete({ where: { id } });
  }

  findByEmail(email: string) {
    return db.user.findUnique({
      where: { email: email },
      select: { id: true, password: true }
    });
  }

  createUserAsOrganizationOwner(organizationName: string, data: Pick<User, 'email' | 'name' | 'password'>) {
    return db.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: data.password,
        organizations: {
          create: {
            role: 'OWNER',
            organization: {
              create: {
                name: organizationName
              }
            }
          }
        }
      }
    });
  }
}