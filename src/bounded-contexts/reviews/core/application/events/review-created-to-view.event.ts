import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { IReviewCreatedMetadata } from '../interfaces/review-created-metadata.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class ReviewCreatedToView implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'ReviewCreatedToView';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: IReviewCreatedMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
