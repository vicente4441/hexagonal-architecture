import { HTTPCode } from 'src/bounded-contexts/shared/constants';
import { DomainException } from 'src/bounded-contexts/shared/domain/exceptions/exception';

export class PasswordHashRequiredException extends DomainException {
  constructor() {
    super('Password hash required', HTTPCode.BAD_REQUEST);
  }
}
