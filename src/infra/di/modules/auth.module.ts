import { SignIn } from '@application/useCases/auth/SignIn.js';
import { SignUp } from '@application/useCases/auth/SignUp.js';
import { container } from 'tsyringe';

import { TOKENS } from '../tokens.js';

export function registerAuthModule() {
  container.register(TOKENS.SignInUseCase, { useClass: SignIn });
  container.register(TOKENS.SignUpUseCase, { useClass: SignUp });
}