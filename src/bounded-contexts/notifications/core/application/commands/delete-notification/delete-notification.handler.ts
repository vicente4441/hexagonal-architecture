import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { DeleteNotificationCommand } from './delete-notification.command';
import { NotificationRepository } from '../../../domain/ports/notification-repository';
import { Notification } from '../../../domain/notification';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { NotificationDeleted } from '../../../domain/events/notification-deleted';

@CommandHandler(DeleteNotificationCommand)
export class DeleteNotificationHandler implements ICommandHandler<DeleteNotificationCommand> {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: DeleteNotificationCommand): Promise<any> {
    const notification = await this.notificationRepository.findById(
      command.id,
      command.userId,
    );

    if (!notification) return;

    notification.delete(
      Uuid.fromString(command.id),
      Uuid.fromString(command.userId),
    );

    await this.notificationRepository.delete(command.id, command.userId);

    const events = notification.pullDomainEvents();

    await this.eventBus.publishAll(events);
  }
}
