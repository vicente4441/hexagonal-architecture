import { HTTPCode } from '../../constants';
import { DomainException } from './exception';

export class RequiredFieldException extends DomainException {
  constructor(data: string) {
    super(`Required field ${data}`, HTTPCode.BAD_REQUEST);
  }
}
