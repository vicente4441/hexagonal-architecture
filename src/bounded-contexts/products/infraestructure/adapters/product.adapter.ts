import { InjectRepository } from '@nestjs/typeorm';
import { ProductRepository } from '../../core/domain/ports/product-repository';
import { ProductEntity } from '../database/write-models/product.entity';
import { Repository } from 'typeorm';
import { Product } from '../../core/domain/entities/product';
import { ProductMapper } from '../mappers/product.mapper';

export class ProductAdapter implements ProductRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  async save(product: Product) {
    const productProps = product.toPrimitives();

    const productCreated = this.productRepository.create(productProps);

    await this.productRepository.save(productCreated);
  }

  async findAll() {
    return await this.productRepository.find();
  }

  async findByIdAndUserId(id: string, userId: string): Promise<Product | null> {
    const product = await this.productRepository.findOneBy({ id, userId });

    if (!product) return null;

    return ProductMapper.toDomain(product);
  }
}
