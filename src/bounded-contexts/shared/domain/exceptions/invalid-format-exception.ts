import { HTTPCode } from '../../constants';
import { DomainException } from './exception';

export class InvalidFormatException extends DomainException {
  constructor(data: string) {
    super(`${data} invalid format`, HTTPCode.BAD_REQUEST);
  }
}
