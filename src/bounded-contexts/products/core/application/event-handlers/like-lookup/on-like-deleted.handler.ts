import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { LikeDeletedIntegration } from 'src/bounded-contexts/shared/domain/events/like/like-deleted-integration';
import { LikeLookupRepository } from '../../ports/like-lookup.repository';

@EventsHandler(LikeDeletedIntegration)
export class OnLikeDeletedHandler implements IEventHandler<LikeDeletedIntegration> {
  constructor(private readonly likeRepository: LikeLookupRepository) {}

  async handle(event: LikeDeletedIntegration) {
    await this.likeRepository.remove(event.aggregateId);
  }
}
