import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class AccountCreated implements DomainEvent {
  readonly eventId: string;
  readonly ocurredOn: Date;
  readonly eventType: string = 'AccountCreated';
  constructor(
    readonly aggregateId: string,
    readonly username: string,
    readonly role: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
