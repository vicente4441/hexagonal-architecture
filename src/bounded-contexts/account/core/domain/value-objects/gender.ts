import { GenderType } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Gender {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(gender: string) {
    return new Gender(gender);
  }

  static fromString(gender: string) {
    return new Gender(gender);
  }

  private validate(gender: string) {
    if (!Object.values(GenderType).includes(gender as GenderType))
      throw new InvalidFormatException('Gender invalid');
  }

  toString() {
    return this.value;
  }
}
