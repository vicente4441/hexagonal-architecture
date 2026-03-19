import { OnAccountUpdatedProjection } from './on-account-updated.projection';
import { OnOrderCreatedToViewProjection } from './on-order-created-to-view.projection';
import { OnOrderStatusUpdatedProjection } from './on-order-status-updated.projection';

export const ProjectionHandlers = [
  OnOrderCreatedToViewProjection,
  OnAccountUpdatedProjection,
  OnOrderStatusUpdatedProjection,
];
