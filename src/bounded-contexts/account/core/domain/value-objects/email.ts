import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Email {
  private constructor(private readonly value: string) {
    if (!this.validate(value)) {
      throw new InvalidFormatException('Email');
    }

    this.value = value;
  }

  static create(email: string) {
    return new Email(email);
  }

  static fromString(email: string) {
    return new Email(email);
  }

  toString() {
    return this.value;
  }

  private validate(email: string) {
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return regexEmail.test(email);
  }
}
