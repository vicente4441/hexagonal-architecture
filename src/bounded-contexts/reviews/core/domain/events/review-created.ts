import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export interface ReviewMetadata {
  receptorId: string;
  transmitterId: string;
  orderId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export class ReviewCreated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'createdReview';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: ReviewMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
