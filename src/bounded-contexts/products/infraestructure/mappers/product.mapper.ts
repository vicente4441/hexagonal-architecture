import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Product } from '../../core/domain/entities/product';
import { ProductEntity } from '../database/write-models/product.entity';
import { Name } from '../../core/domain/value-objects/name';
import { Price } from '../../core/domain/value-objects/price';
import { ListingType } from '../../core/domain/value-objects/listing-type';
import { Status } from '../../core/domain/value-objects/status';

export class ProductMapper {
  static toDomain(product: ProductEntity) {
    return Product.reconstitute(
      Uuid.fromString(product.id),
      Uuid.fromString(product.userId),
      Uuid.fromString(product.categoryId),
      Name.fromString(product.name),
      Price.fromString(product.price),
      ListingType.fromString(product.listingType),
      Status.fromString(product.status),
      product.createdAt,
    );
  }
}
