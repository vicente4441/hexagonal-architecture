import { HTTPCode } from '../../constants';
import { DomainException } from './exception';

export class AlreadyExistsException extends DomainException {
  constructor(data: string) {
    super(`${data} already exists`, HTTPCode.CONFLICT);
  }
}
