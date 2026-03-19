import { IProductView } from '../interfaces/product-view.interface';

export abstract class ProductViewRepository {
  abstract findAll(userId?: string): Promise<IProductView[]>;
  abstract findAllMine(userId: string): Promise<IProductView[]>;
  abstract save(product: IProductView): Promise<void>;
  abstract updateAccountUsername(
    userId: string,
    username: string,
  ): Promise<void>;
  abstract updateDetails(
    id: string,
    userId: string,
    name: string,
    categoryId: string,
    categoryName: string,
    price: number,
  ): Promise<void>;
  abstract updateStatus(
    id: string,
    userId: string,
    status: string,
  ): Promise<void>;
  abstract updateCategoryName(
    categoryId: string,
    categoryName: string,
  ): Promise<void>;
}
