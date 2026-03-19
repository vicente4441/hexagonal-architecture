import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { NotificationDeleted } from '../../domain/events/notification-deleted';
import { NotificationViewRepository } from '../ports/notification-view-repository';

@EventsHandler(NotificationDeleted)
export class OnNotificationDeletedProjection implements IEventHandler<NotificationDeleted> {
  constructor(
    private readonly notificationViewRepository: NotificationViewRepository,
  ) {}

  async handle(event: NotificationDeleted) {
    await this.notificationViewRepository.remove(
      event.aggregateId,
      event.userId,
    );
  }
}
