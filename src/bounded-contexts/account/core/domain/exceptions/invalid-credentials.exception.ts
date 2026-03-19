import { HTTPCode } from 'src/bounded-contexts/shared/constants';
import { DomainException } from 'src/bounded-contexts/shared/domain/exceptions/exception';

export class InvalidCredentialsException extends DomainException {
  constructor() {
    super('Invalid credentials', HTTPCode.UNAUTHORIZED);
  }
}
