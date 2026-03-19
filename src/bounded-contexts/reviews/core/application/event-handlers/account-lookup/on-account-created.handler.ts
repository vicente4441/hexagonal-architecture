import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-created-integration';
import { AccountLookupRepository } from '../../ports/account-lookup-repository';

@EventsHandler(AccountCreatedIntegration)
export class OnAccountCreatedHandler implements IEventHandler<AccountCreatedIntegration> {
  constructor(private readonly accountRepository: AccountLookupRepository) {}

  async handle(event: AccountCreatedIntegration) {
    const accountCreated = {
      id: event.aggregateId,
      username: event.username,
    };

    await this.accountRepository.save(accountCreated);
  }
}
