import { ProductListingType } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

export class ListingType {
  constructor(private readonly value: string) {
    this.validate(value);
    this.value = value;
  }

  static create(listingType: string) {
    return new ListingType(listingType);
  }

  static fromString(listingType: string) {
    return new ListingType(listingType);
  }

  private validate(listingType: string) {
    if (
      !Object.values(ProductListingType).includes(
        listingType as ProductListingType,
      )
    )
      throw new InvalidFormatException('Listing type');
  }

  toString() {
    return this.value;
  }
}
