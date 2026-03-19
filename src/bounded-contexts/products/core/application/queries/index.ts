import { FindAllCategoriesHandler } from './find-all-categories/find-all-categories.handler';
import { FindAllMineHandler } from './find-all-mine/find-all-mine.handler';
import { FindAllProductsHandler } from './find-all-products/find-all-products.handler';

export const QueryHandlers = [
  FindAllCategoriesHandler,
  FindAllMineHandler,
  FindAllProductsHandler,
];
