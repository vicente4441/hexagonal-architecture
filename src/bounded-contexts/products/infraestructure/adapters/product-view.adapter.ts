import { Not, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductViewEntity } from '../database/read-models/product-view.entity';
import { ProductViewRepository } from '../../core/application/ports/product-view.repository';
import { IProductView } from '../../core/application/interfaces/product-view.interface';
import { ProductStatus } from 'src/bounded-contexts/shared/constants';

export class ProductViewAdapter implements ProductViewRepository {
  constructor(
    @InjectRepository(ProductViewEntity)
    private readonly productViewRepository: Repository<ProductViewEntity>,
  ) {}

  async findAll() {
    const products = await this.productViewRepository.find({
      where: { status: Not(ProductStatus.ARCHIVED) },
    });

    return products;
  }

  async findAllMine(userId: string) {
    return await this.productViewRepository.find({ where: { userId } });
  }

  async save(productView: IProductView) {
    const productViewCreated = this.productViewRepository.create(productView);

    await this.productViewRepository.save(productViewCreated);
  }

  async updateAccountUsername(userId: string, username: string): Promise<void> {
    await this.productViewRepository.update({ userId }, { username });
  }

  async updateDetails(
    id: string,
    userId: string,
    name: string,
    categoryId: string,
    categoryName: string,
    price: number,
  ): Promise<void> {
    const result = await this.productViewRepository.update(
      { id, userId },
      { name, categoryId, categoryName, price },
    );

    console.log(result);
  }

  async updateStatus(
    id: string,
    userId: string,
    status: string,
  ): Promise<void> {
    await this.productViewRepository.update({ id, userId }, { status });
  }

  async updateCategoryName(
    categoryId: string,
    categoryName: string,
  ): Promise<void> {
    await this.productViewRepository.update({ categoryId }, { categoryName });
  }
}
