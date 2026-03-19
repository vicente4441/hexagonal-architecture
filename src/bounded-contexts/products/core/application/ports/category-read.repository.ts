import { ICategoryView } from '../interfaces/category-read.interface';

export abstract class CategoryReadRepository {
  abstract findAll(): Promise<ICategoryView[]>;
  abstract findById(categoryId: string): Promise<ICategoryView | null>;
}
