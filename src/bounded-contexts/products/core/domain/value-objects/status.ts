import { ProductStatus } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Status {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(status: string) {
    return new Status(status);
  }

  static fromString(status: string) {
    return new Status(status);
  }

  private validate(status: string) {
    if (!Object.values(ProductStatus).includes(status as ProductStatus))
      throw new InvalidFormatException('Status');
  }

  toString() {
    return this.value;
  }
}
