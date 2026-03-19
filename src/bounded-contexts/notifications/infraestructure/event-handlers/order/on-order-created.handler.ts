import {
  CommandBus,
  EventBus,
  EventsHandler,
  IEventHandler,
} from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { OrderCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-created-integration';
import { NotificationCreatedToView } from '../../../core/application/events/notification-created-to-view';
import { OrderCreatedACL } from '../../acl/order/order-created.acl';

@EventsHandler(OrderCreatedIntegration)
export class OnOrderCreatedHandler implements IEventHandler<OrderCreatedIntegration> {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly eventBus: EventBus,
  ) {}

  async handle(event: OrderCreatedIntegration) {
    try {
      const notification = await this.commandBus.execute(
        OrderCreatedACL.fromIntegrationEvent(event),
      );

      const notificationProps = notification.toPrimitives();

      const metadata = {
        read: notificationProps.read,
        type: notificationProps.type,
        transmitterId: notificationProps.transmitterId,
        receptorId: notificationProps.receptorId,
        transmitterUsername: event.metadata.transmitterUsername,
        productName: event.metadata.productName,
        productListingType: event.metadata.productListingType,
        createdAt: notificationProps.createdAt,
      };

      await this.eventBus.publish(
        new NotificationCreatedToView(notificationProps.id, metadata),
      );
    } catch (error) {
      Logger.error(
        `Error al manejar el evento OrderCreatedIntegration: ${error}`,
        'OnOrderCreatedIntegrationHandler',
      );
    }
  }
}
