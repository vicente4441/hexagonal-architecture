import { DomainEvent } from '../../interfaces/events/event.interface';
import { Uuid } from '../../value-objects/uuid';

export class AccountUpdatedIntegration implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'AccountUpdatedIntegration';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly username: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
