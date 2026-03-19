import { IProductViewResponseDto } from '../interfaces/product-view-dto.interface';

export class ProductResponseDto {
  constructor(
    readonly id: string,
    readonly username: string,
    readonly name: string,
    readonly price: number,
    readonly listingType: string,
    readonly createdAt: Date,
    readonly liked: boolean,
  ) {}

  static fromView(product: IProductViewResponseDto) {
    return new ProductResponseDto(
      product.id,
      product.username,
      product.name,
      product.price,
      product.listingType,
      product.createdAt,
      product.liked,
    );
  }
}
