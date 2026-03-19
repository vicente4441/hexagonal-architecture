import { Product } from '../entities/product';

export abstract class ProductRepository {
  abstract save(product: Product): Promise<void>;
  abstract findByIdAndUserId(
    id: string,
    userId: string,
  ): Promise<Product | null>;
}
