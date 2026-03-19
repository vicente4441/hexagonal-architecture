import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryRepository } from '../../core/domain/ports/category-repository';
import { CategoryEntity } from '../database/write-models/category.entity';
import { Category } from '../../core/domain/entities/category';
import { CategoryMapper } from '../mappers/category.mapper';

export class CategoryAdapter extends CategoryRepository {
  constructor(
    @InjectRepository(CategoryEntity)
    private readonly categoryRepository: Repository<CategoryEntity>,
  ) {
    super();
  }

  async save(category: Category) {
    const categoryProps = category.toPrimitives();

    const categoryCreated = this.categoryRepository.create(categoryProps);

    await this.categoryRepository.save(categoryCreated);
  }

  async findById(id: string): Promise<Category | null> {
    const category = await this.categoryRepository.findOneBy({ id });

    if (!category) return null;

    return CategoryMapper.toDomain(category);
  }
}
