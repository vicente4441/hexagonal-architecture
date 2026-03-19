import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class ProductStatusUpdated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'ProductUpdated';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly actorId: string,
    readonly status: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
