import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ICategoryView } from '../../../products/core/application/interfaces/category-read.interface';
import { CategoryEntity } from '../database/write-models/category.entity';
import { CategoryReadRepository } from '../../core/application/ports/category-read.repository';

export class CategoryReadAdapter implements CategoryReadRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {}

  async findAll(): Promise<ICategoryView[]> {
    return await this.categoryRepository.find();
  }

  async findById(categoryId: string): Promise<ICategoryView | null> {
    return await this.categoryRepository.findOneBy({ id: categoryId });
  }
}
