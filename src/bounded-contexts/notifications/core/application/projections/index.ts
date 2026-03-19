import { OnAccountUsernameUpdatedProjection } from './on-account-username-updated.projection';
import { OnNotificationCreatedProjection } from './on-notification-created.projection';
import { OnNotificationDeletedProjection } from './on-notification-deleted-projection';
import { OnNotificationUpdatedProjection } from './on-notification-updated.projection';

export const ProjectionHandlers = [
  OnNotificationCreatedProjection,
  OnNotificationUpdatedProjection,
  OnNotificationDeletedProjection,
  OnAccountUsernameUpdatedProjection,
];
