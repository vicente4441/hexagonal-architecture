import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { ProductViewRepository } from '../ports/product-view.repository';

@EventsHandler(AccountUpdatedIntegration)
export class OnAccountDetailsUpdatedProjection implements IEventHandler<AccountUpdatedIntegration> {
  constructor(private readonly productRepository: ProductViewRepository) {}

  async handle(event: AccountUpdatedIntegration) {
    await this.productRepository.updateAccountUsername(
      event.aggregateId,
      event.username,
    );
  }
}
