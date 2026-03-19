import { IProductLookup } from '../interfaces/product-lookup.interface';

export abstract class ProductLookupRepository {
  abstract findById(id: string): Promise<IProductLookup | null>;
  abstract save(product: IProductLookup): Promise<void>;
}
