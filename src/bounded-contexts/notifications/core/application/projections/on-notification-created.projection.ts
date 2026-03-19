import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { NotificationViewRepository } from '../ports/notification-view-repository';
import { NotificationCreatedToView } from '../events/notification-created-to-view';
import { Logger } from '@nestjs/common';

@EventsHandler(NotificationCreatedToView)
export class OnNotificationCreatedProjection implements IEventHandler<NotificationCreatedToView> {
  constructor(
    private readonly notificationViewRepository: NotificationViewRepository,
  ) {}

  async handle(event: NotificationCreatedToView) {
    try {
      const notificationView = {
        id: event.aggregateId,
        read: event.metadata.read,
        type: event.metadata.type,
        transmitterId: event.metadata.transmitterId,
        receptorId: event.metadata.receptorId,
        transmitterUsername: event.metadata.transmitterUsername,
        productName: event.metadata.productName,
        productListingType: event.metadata.productListingType,
        createdAt: event.metadata.createdAt,
      };

      return await this.notificationViewRepository.save(notificationView);
    } catch (error) {
      Logger.error(
        `Error al guardar la notificación en la vista: ${error}`,
        'NotificationCreatedHandler',
      );
    }
  }
}
