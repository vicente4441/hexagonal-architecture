import { HTTPCode } from '../../constants';
import { DomainException } from './exception';

export class NotFoundException extends DomainException {
  constructor(data: string) {
    super(`${data} not found`, HTTPCode.NOT_FOUND);
  }
}
