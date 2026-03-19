import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { NotificationUpdated } from '../../domain/events/notification-updated';
import { NotificationViewRepository } from '../ports/notification-view-repository';

@EventsHandler(NotificationUpdated)
export class OnNotificationUpdatedProjection implements IEventHandler<NotificationUpdated> {
  constructor(
    private readonly notificationViewepository: NotificationViewRepository,
  ) {}

  async handle(event: NotificationUpdated) {
    await this.notificationViewepository.updateReadNotification(
      event.aggregateId,
      event.userId,
      event.read,
    );
  }
}
