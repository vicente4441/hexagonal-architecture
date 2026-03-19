import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ReviewViewRepository } from '../ports/review-view-repository';
import { Logger } from '@nestjs/common';
import { ReviewCreatedToView } from '../events/review-created-to-view.event';

@EventsHandler(ReviewCreatedToView)
export class OnReviewCreatedToViewProjection implements IEventHandler<ReviewCreatedToView> {
  constructor(private readonly reviewViewRepository: ReviewViewRepository) {}

  async handle(event: ReviewCreatedToView) {
    try {
      await this.reviewViewRepository.save({
        id: event.aggregateId,
        comment: event.metadata.comment,
        rating: event.metadata.rating,
        receptorId: event.metadata.receptorId,
        transmitterId: event.metadata.transmitterId,
        transmitterUsername: event.metadata.transmitterUsername,
        orderStatus: event.metadata.orderStatus,
        createdAt: event.metadata.createdAt,
      });
    } catch (error) {
      Logger.error(
        `Error al manejar el evento ReviewCreated: ${error}`,
        'OnCreatedReviewHandler',
      );
    }
  }
}
