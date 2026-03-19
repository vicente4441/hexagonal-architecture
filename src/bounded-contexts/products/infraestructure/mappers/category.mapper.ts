import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Category } from '../../core/domain/entities/category';
import { CategoryEntity } from '../database/write-models/category.entity';
import { CategoryName } from '../../core/domain/value-objects/category-name';

export class CategoryMapper {
  static toDomain(category: CategoryEntity) {
    return Category.reconstitute(
      Uuid.fromString(category.id),
      CategoryName.fromString(category.name),
      category.createdAt,
    );
  }
}
