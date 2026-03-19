import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { LikeCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/like/like-created-integration';
import { LikeLookupRepository } from '../../ports/like-lookup.repository';

@EventsHandler(LikeCreatedIntegration)
export class OnLikeCreatedHandler implements IEventHandler<LikeCreatedIntegration> {
  constructor(private readonly likeRepository: LikeLookupRepository) {}

  async handle(event: LikeCreatedIntegration) {
    const likeCreated = {
      id: event.aggregateId,
      userId: event.userId,
      productId: event.productId,
    };

    await this.likeRepository.save(likeCreated);
  }
}
