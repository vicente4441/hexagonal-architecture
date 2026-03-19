import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class NotificationUpdated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string;
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly userId: string,
    readonly read: boolean,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
