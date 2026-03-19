import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class Rating {
  constructor(private readonly value: number) {
    this.validate(value);
    this.value = value;
  }

  static create(rating: number) {
    return new Rating(rating);
  }

  static fromString(rating: number) {
    return new Rating(rating);
  }

  private validate(rating: number) {
    const ratingRegex = /^[1-5]$/;

    if (!ratingRegex.test(rating.toString()))
      throw new InvalidFormatException('Rating');
  }

  toPrimitive() {
    return this.value;
  }
}
