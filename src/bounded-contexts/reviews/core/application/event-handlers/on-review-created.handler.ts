import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ReviewCreated } from '../../domain/events/review-created';
import { Logger } from '@nestjs/common';

@EventsHandler(ReviewCreated)
export class OnReviewCreatedHandler implements IEventHandler<ReviewCreated> {
  handle(event: ReviewCreated) {
    Logger.log(`Review created: ${event.aggregateId}`);
  }
}
