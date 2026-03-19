import { DomainEvent } from '../../interfaces/events/event.interface';
import { Uuid } from '../../value-objects/uuid';

export class LikeCreatedIntegration implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'LikeCreatedIntegration';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly userId: string,
    readonly productId: string,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
