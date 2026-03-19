import { OnAccountCreatedHandler } from './account-lookup/on-account-created.handler';
import { OnLikeCreatedHandler } from './like-lookup/on-like-created.handler';
import { OnLikeDeletedHandler } from './like-lookup/on-like-deleted.handler';
import { OnProductCreatedHandler } from './on-product-created.handler';

export const EventHandlers = [
  OnProductCreatedHandler,
  OnLikeCreatedHandler,
  OnLikeDeletedHandler,
  OnAccountCreatedHandler,
];
