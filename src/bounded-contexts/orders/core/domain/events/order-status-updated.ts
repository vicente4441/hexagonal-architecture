import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class OrderStatusUpdated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'OrderStatusUpdated';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly status: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
