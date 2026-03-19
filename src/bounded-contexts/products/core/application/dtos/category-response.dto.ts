import { CategoryEntity } from 'src/bounded-contexts/products/infraestructure/database/write-models/category.entity';

export class CategoryResponseDto {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly createdAt: Date,
  ) {}

  static fromView(category: CategoryEntity) {
    return new CategoryResponseDto(
      category.id,
      category.name,
      category.createdAt,
    );
  }
}
