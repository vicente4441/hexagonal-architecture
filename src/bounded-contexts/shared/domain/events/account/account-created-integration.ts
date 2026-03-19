import { DomainEvent } from '../../interfaces/events/event.interface';
import { Uuid } from '../../value-objects/uuid';

export class AccountCreatedIntegration implements DomainEvent {
  readonly eventId: string;
  readonly ocurredOn: Date;
  readonly eventType: string = 'AccountCreatedIntegration';

  constructor(
    readonly aggregateId: string,
    readonly username: string,
    readonly role: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
