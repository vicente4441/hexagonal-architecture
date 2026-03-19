import { OnAccountCreatedHandler } from './account-lookup/on-account-created.handler';
import { OnAccountUpdatedHandler } from './account-lookup/on-account-updated.handler';
import { OnOrderCreatedHandler } from './on-order-created.handler';
import { OnProductCreatedHandler } from './product-lookup/on-product-created.handler';
import { OnProductUpdatedHandler } from './product-lookup/on-product-updated.handler';

export const EventHandlers = [
  OnOrderCreatedHandler,
  OnAccountCreatedHandler,
  OnAccountUpdatedHandler,
  OnProductCreatedHandler,
  OnProductUpdatedHandler,
];
