import { InjectRepository } from '@nestjs/typeorm';
import { ProductLookupEntity } from '../database/read-models/product-lookup.entity';
import { Repository } from 'typeorm';
import { ProductLookupRepository } from '../../core/application/ports/product-lookup.repository';
import { IProductLookup } from '../../core/application/interfaces/product-lookup.interface';

export class ProductLookupAdapter implements ProductLookupRepository {
  constructor(
    @InjectRepository(ProductLookupEntity)
    private readonly productLookupRepository: Repository<ProductLookupEntity>,
  ) {}

  async findById(id: string): Promise<IProductLookup | null> {
    return await this.productLookupRepository.findOneBy({ id });
  }

  async save(product: IProductLookup): Promise<void> {
    const productCreated = this.productLookupRepository.create(product);

    await this.productLookupRepository.save(productCreated);
  }
}
