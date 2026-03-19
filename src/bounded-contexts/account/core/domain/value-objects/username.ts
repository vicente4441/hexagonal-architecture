import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Username {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(username: string) {
    return new Username(username);
  }

  static fromString(username: string) {
    return new Username(username);
  }

  private validate(username: string) {
    const usernameRegex = /^[a-zA-Z0-9._-]{3,20}$/;

    if (!usernameRegex.test(username))
      throw new InvalidFormatException('Username');
  }

  toString() {
    return this.value;
  }
}
