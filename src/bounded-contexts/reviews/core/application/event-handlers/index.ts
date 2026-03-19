import { OnAccountCreatedHandler } from './account-lookup/on-account-created.handler';
import { OnAccountUpdatedHandler } from './account-lookup/on-account-updated.handler';
import { OnReviewCreatedHandler } from './on-review-created.handler';
import { OnReviewDeletedHandler } from './on-review-deleted.handler';
import { OnReviewUpdatedHandler } from './on-review-updated.handler';
import { OnOrderCreatedHandler } from './order-lookup/on-order-created.handler';
import { OnOrderStatusUpdatedHandler } from './order-lookup/on-order-status-updated.handler';

export const EventHandlers = [
  OnReviewCreatedHandler,
  OnAccountCreatedHandler,
  OnAccountUpdatedHandler,
  OnOrderCreatedHandler,
  OnOrderStatusUpdatedHandler,
  OnReviewUpdatedHandler,
  OnReviewDeletedHandler,
];
