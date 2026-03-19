import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { OrderViewRepository } from '../ports/order-view.repository';

@EventsHandler(AccountUpdatedIntegration)
export class OnAccountUpdatedProjection implements IEventHandler<AccountUpdatedIntegration> {
  constructor(private readonly orderViewRepository: OrderViewRepository) {}

  async handle(event: AccountUpdatedIntegration) {
    await this.orderViewRepository.updateAccountUsername(
      event.aggregateId,
      event.username,
    );
  }
}
