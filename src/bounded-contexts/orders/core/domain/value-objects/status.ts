import { OrderStatus } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Status {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(status: string) {
    return new Status(status);
  }

  private validate(status: string) {
    if (!Object.values(OrderStatus).includes(status as OrderStatus))
      throw new InvalidFormatException('Status');
  }

  static fromString(status: string) {
    return new Status(status);
  }

  toString() {
    return this.value;
  }
}
