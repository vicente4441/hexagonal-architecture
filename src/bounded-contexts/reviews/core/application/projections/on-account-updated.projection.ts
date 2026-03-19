import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { ReviewViewRepository } from '../ports/review-view-repository';

@EventsHandler(AccountUpdatedIntegration)
export class OnAccountUpdatedProjection implements IEventHandler<AccountUpdatedIntegration> {
  constructor(private readonly reviewViewRepository: ReviewViewRepository) {}

  async handle(event: AccountUpdatedIntegration) {
    return await this.reviewViewRepository.updateAccountUsername(
      event.aggregateId,
      event.username,
    );
  }
}
