import { InjectRepository } from '@nestjs/typeorm';
import { ProductLookupEntity } from '../database/read-models/product-lookup.entity';
import { Repository } from 'typeorm';
import { ProductLookupRepository } from '../../core/application/ports/product-lookup.repository';
import { IProductLookup } from '../../core/application/interfaces/product-lookup.interface';
import { IProductUpdatedMetadata } from 'src/bounded-contexts/shared/domain/interfaces/events/product/product-updated-metadata.interface';

export class ProductLookupAdapter extends ProductLookupRepository {
  constructor(
    @InjectRepository(ProductLookupEntity)
    private readonly productLookupRepository: Repository<ProductLookupEntity>,
  ) {
    super();
  }

  async findByIdAndUserId(id: string, userId: string) {
    return await this.productLookupRepository.findOneBy({
      id,
      userId,
    });
  }

  async save(product: IProductLookup): Promise<void> {
    const productCreated = this.productLookupRepository.create(product);

    await this.productLookupRepository.save(productCreated);
  }

  async updateProduct(
    id: string,
    product: IProductUpdatedMetadata,
  ): Promise<void> {
    await this.productLookupRepository.update(
      { id, userId: product.userId },
      { name: product.name },
    );
  }
}
