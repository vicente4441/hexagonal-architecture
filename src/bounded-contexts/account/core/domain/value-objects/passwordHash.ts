import { RequiredFieldException } from 'src/bounded-contexts/shared/domain/exceptions/required-field-exception';
import { PasswordHashRequiredException } from '../exceptions/password-hash-required.exception';

export class PasswordHash {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(passwordHash: string) {
    return new PasswordHash(passwordHash);
  }

  private validate(passwordHash: string) {
    if (!passwordHash) throw new RequiredFieldException('password');

    const regexHashed = /^\$2[ayb]\$.{56}$/;

    if (!regexHashed.test(passwordHash))
      throw new PasswordHashRequiredException();
  }

  static fromString(passwordHash: string) {
    return new PasswordHash(passwordHash);
  }

  toString() {
    return this.value;
  }
}
