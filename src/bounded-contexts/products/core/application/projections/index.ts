import { OnAccountDetailsUpdatedProjection } from './on-account-details-updated.projection';
import { OnCategoryUpdatedProjection } from './on-category-updated.projection';
import { OnProductCreatedToViewProjection } from './on-product-created-to-view.projection';
import { OnProductDetailsUpdated } from './on-product-details-updated.projection';
import { OnProductStatusUpdatedProjection } from './on-product-status-updated.projection';

export const ProjectionHandlers = [
  OnAccountDetailsUpdatedProjection,
  OnCategoryUpdatedProjection,
  OnProductDetailsUpdated,
  OnProductCreatedToViewProjection,
  OnProductStatusUpdatedProjection,
];
