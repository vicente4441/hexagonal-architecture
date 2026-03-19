import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class ReviewUpdated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'ReviewUpdated';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly comment: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
