import {
  CommandBus,
  EventBus,
  EventsHandler,
  IEventHandler,
} from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { OrderStatusUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-status-updated-integration';
import { NotificationCreatedToView } from '../../../core/application/events/notification-created-to-view';
import { OrderStatusUpdatedACL } from '../../acl/order/order-status-updated.acl';
import { CreateNotificationCommand } from 'src/bounded-contexts/notifications/core/application/commands/create-notification/create-notification.command';

@EventsHandler(OrderStatusUpdatedIntegration)
export class OnOrderStatusUpdatedHandler implements IEventHandler<OrderStatusUpdatedIntegration> {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly eventBus: EventBus,
  ) {}

  async handle(event: OrderStatusUpdatedIntegration) {
    const notificationTranslate =
      OrderStatusUpdatedACL.fromIntegrationEvent(event);

    const notification = await this.commandBus.execute(
      new CreateNotificationCommand(
        notificationTranslate.transmitterId,
        notificationTranslate.receptorId,
        notificationTranslate.orderId,
        notificationTranslate.productId,
        notificationTranslate.read,
        notificationTranslate.type,
      ),
    );

    const notificationProps = notification.toPrimitives();

    const metadata = {
      ...notificationTranslate,
      createdAt: notificationProps.createdAt,
    };

    await this.eventBus.publish(
      new NotificationCreatedToView(notificationProps.id, metadata),
    );
  }
  catch(error) {
    Logger.error(
      `Error al manejar el evento OrderCreatedIntegration: ${error}`,
      'OnOrderCreatedIntegrationHandler',
    );
  }
}
