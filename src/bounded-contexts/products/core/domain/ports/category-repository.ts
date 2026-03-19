import { Category } from '../entities/category';

export abstract class CategoryRepository {
  abstract findById(id: string): Promise<Category | null>;
  abstract save(category: Category): Promise<void>;
}
