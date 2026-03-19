import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class CategoryName {
  private constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(name: string) {
    return new CategoryName(name);
  }

  static fromString(name: string) {
    return new CategoryName(name);
  }

  private validate(name: string) {
    const nameRegex =
      /^(?=.{3,50}$)(?=.*\p{L})[\p{L}\p{N}]+(?: [\p{L}\p{N}]+)*$/u;
    if (!nameRegex.test(name)) throw new InvalidFormatException('Name');
  }

  toString() {
    return this.value;
  }
}
