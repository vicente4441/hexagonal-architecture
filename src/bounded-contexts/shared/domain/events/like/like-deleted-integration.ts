import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from '../../value-objects/uuid';

export class LikeDeletedIntegration implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'LikeDeletedIntegration';
  readonly ocurredOn: Date;

  constructor(readonly aggregateId: string) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
