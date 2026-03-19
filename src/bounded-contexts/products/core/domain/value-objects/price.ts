import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Price {
  constructor(private readonly value: number) {
    this.validate(value);
    this.value = value;
  }

  static create(price: string) {
    if (isNaN(Number(price))) throw new InvalidFormatException('Price');

    const convertPrice = Number(price);

    return new Price(convertPrice);
  }

  static fromString(price: number) {
    return new Price(price);
  }

  private validate(price: number) {
    const priceRegex = /^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/;

    if (!priceRegex.test(price.toString()))
      throw new InvalidFormatException('Price');
  }

  toPrimitive() {
    return this.value;
  }
}
