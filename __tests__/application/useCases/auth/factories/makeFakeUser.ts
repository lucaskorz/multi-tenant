import type { User } from '@domain/entities/User.js';
import { faker } from '@faker-js/faker';

export function makeFakeUser(props?: Partial<User>): User {
  return {
    id: faker.string.uuid(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    name: faker.internet.username(),
    organizations: [],
    ...props
  };
}