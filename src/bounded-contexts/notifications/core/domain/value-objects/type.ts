import { NotificationType } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Type {
  private constructor(private readonly value: string) {
    this.validate(value);

    this.value = value;
  }

  static create(type: string) {
    return new Type(type);
  }

  static fromString(type: string) {
    return new Type(type);
  }

  private validate(type: string) {
    if (!Object.values(NotificationType).includes(type as NotificationType))
      throw new InvalidFormatException('Type');
  }

  toString() {
    return this.value;
  }
}
