import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreateNotificationCommand } from './create-notification.command';
import { NotificationRepository } from '../../../domain/ports/notification-repository';
import { Notification } from '../../../domain/notification';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Type } from '../../../domain/value-objects/type';

@CommandHandler(CreateNotificationCommand)
export class CreateNotificationHandler implements ICommandHandler<CreateNotificationCommand> {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateNotificationCommand): Promise<Notification> {
    const notification = Notification.create(
      Uuid.generate(),
      false,
      Type.create(command.type),
      Uuid.fromString(command.transmitterId),
      Uuid.fromString(command.receptorId),
      Uuid.fromString(command.orderId),
      Uuid.fromString(command.productId),
      new Date(),
    );

    const savedNotification =
      await this.notificationRepository.save(notification);

    const events = notification.pullDomainEvents();

    await this.eventBus.publishAll(events);

    return savedNotification;
  }
}
