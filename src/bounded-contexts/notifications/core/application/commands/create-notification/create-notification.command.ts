import { Command } from '@nestjs/cqrs';
import { Notification } from '../../../domain/notification';

export class CreateNotificationCommand extends Command<Notification> {
  constructor(
    readonly transmitterId: string,
    readonly receptorId: string,
    readonly orderId: string,
    readonly productId: string,
    readonly read: boolean,
    readonly type: string,
  ) {
    super();
  }
}
