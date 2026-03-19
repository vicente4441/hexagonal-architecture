import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Name {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(name: string) {
    return new Name(name);
  }

  static fromString(name: string) {
    return new Name(name);
  }

  private validate(name: string) {
    const nameRegex =
      /^(?=.{3,100}$)(?=.*\p{L})[\p{L}\p{N}.\-+/]+(?:\s+[\p{L}\p{N}.\-+/]+)*$/u;

    if (!nameRegex.test(name)) throw new InvalidFormatException('Name');
  }

  toString() {
    return this.value;
  }
}
