import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ReviewUpdated } from '../../domain/events/review-updated';
import { ReviewViewRepository } from '../ports/review-view-repository';

@EventsHandler(ReviewUpdated)
export class OnReviewUpdatedHandler implements IEventHandler<ReviewUpdated> {
  constructor(private readonly reviewViewRepository: ReviewViewRepository) {}
  async handle(event: ReviewUpdated) {
    await this.reviewViewRepository.update(event.aggregateId, event.comment);
  }
}
