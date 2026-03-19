import { CreateAccountHandler } from './create-account/create-account.handler';
import { UpdateEmailHandler } from './update-email/update-email.handler';
import { UpdatePasswordHandler } from './update-password/update-pasword.handler';
import { UpdateDetailsHandler } from './update-details/update-details.handler';
import { LoginHandler } from './login/login.handler';

export const CommandHandlers = [
  CreateAccountHandler,
  UpdateEmailHandler,
  UpdatePasswordHandler,
  UpdateDetailsHandler,
  LoginHandler,
];
