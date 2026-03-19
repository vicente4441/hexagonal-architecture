import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ReviewDeleted } from '../../domain/events/review-deleted';
import { ReviewViewRepository } from '../ports/review-view-repository';

@EventsHandler(ReviewDeleted)
export class OnReviewDeletedHandler implements IEventHandler<ReviewDeleted> {
  constructor(private readonly reviewViewRepository: ReviewViewRepository) {}

  async handle(event: ReviewDeleted) {
    await this.reviewViewRepository.remove(event.aggregateId, event.actorId);
  }
}
