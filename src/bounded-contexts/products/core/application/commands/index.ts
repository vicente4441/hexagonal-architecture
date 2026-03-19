import { CreateCategoryHandler } from './create-category/create-category.handler';
import { CreateProductHandler } from './create-product/create-product.handler';
import { UpdateCategoryHandler } from './update-category/update-category.handler';
import { UpdateProductStatusHandler } from './update-product-status/update-product-status.handler';
import { UpdateProductDetailsHandler } from './update-product-details/update-product-details.handler';

export const CommandHandlers = [
  CreateCategoryHandler,
  CreateProductHandler,
  UpdateProductDetailsHandler,
  UpdateProductStatusHandler,
  UpdateCategoryHandler,
];
