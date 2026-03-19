import { CreateNotificationCommand } from 'src/bounded-contexts/notifications/core/application/commands/create-notification/create-notification.command';
import { NotificationType } from 'src/bounded-contexts/shared/constants';
import { OrderCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-created-integration';

export class OrderCreatedACL {
  static fromIntegrationEvent(
    event: OrderCreatedIntegration,
  ): CreateNotificationCommand {
    return new CreateNotificationCommand(
      event.metadata.actorId,
      event.metadata.receptorId,
      event.aggregateId,
      event.metadata.productId,
      false,
      NotificationType.ORDER_CREATED,
    );
  }
}
