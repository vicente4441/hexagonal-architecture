import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { v4 as UuidV4 } from 'uuid';

export class NotificationCreated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'NotificationCreated';
  readonly ocurredOn: Date;
  constructor(
    readonly aggregateId: string,
    readonly read: boolean,
    readonly type: string,
    readonly transmitterId: string,
    readonly receptorId: string,
    readonly productId: string,
    readonly orderId: string,
    readonly createdAt: Date,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
