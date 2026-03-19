import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { UpdateNotificationCommand } from './update-notification.command';
import { NotificationRepository } from '../../../domain/ports/notification-repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@CommandHandler(UpdateNotificationCommand)
export class UpdateNotificationHandler implements ICommandHandler<UpdateNotificationCommand> {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateNotificationCommand): Promise<any> {
    const notification = await this.notificationRepository.findById(
      command.id,
      command.userId,
    );

    if (!notification) throw new NotFoundException('Notification');

    notification.changeRead(command.read);

    await this.notificationRepository.save(notification);

    const events = notification.pullDomainEvents();

    await this.eventBus.publishAll(events);
  }
}
