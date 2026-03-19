import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { v4 as UuidV4 } from 'uuid';

export class OrderCreated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'OrderCreated';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly productId: string,
    readonly transmitterId: string,
    readonly receptorId: string,
    readonly status: string,
    readonly createdAt: Date,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
