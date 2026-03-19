import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { INotificationCreatedMetadata } from '../interfaces/notification-created-metadata.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class NotificationCreatedToView implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'NotificationCreatedToView';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: INotificationCreatedMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
