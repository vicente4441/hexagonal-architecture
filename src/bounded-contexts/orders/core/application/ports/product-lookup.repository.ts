import { IProductUpdatedMetadata } from 'src/bounded-contexts/shared/domain/interfaces/events/product/product-updated-metadata.interface';
import { IProductLookup } from '../interfaces/product-lookup.interface';

export abstract class ProductLookupRepository {
  abstract save(product: IProductLookup): Promise<void>;
  abstract findByIdAndUserId(
    id: string,
    userId: string,
  ): Promise<IProductLookup | null>;
  abstract updateProduct(
    id: string,
    product: IProductUpdatedMetadata,
  ): Promise<void>;
}
