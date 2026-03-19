import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { AccountLookupRepository } from '../../ports/account-lookup.repository';

@EventsHandler(AccountUpdatedIntegration)
export class OnAccountUpdatedHandler implements IEventHandler<AccountUpdatedIntegration> {
  constructor(private readonly accountRepository: AccountLookupRepository) {}

  async handle(event: AccountUpdatedIntegration) {
    await this.accountRepository.updateUsername(
      event.aggregateId,
      event.username,
    );
  }
}
