import { faker } from '@faker-js/faker';

export function makeParamsSignUp() {
  return {
    user: {
      name: faker.person.firstName(),
      email: faker.internet.email(),
      password: faker.internet.password()
    },
    organization: {
      name: faker.company.name()
    }
  };
}