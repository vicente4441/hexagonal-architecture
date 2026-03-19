import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountCreated } from '../../domain/events/account-created';
import { Logger } from '@nestjs/common';

@EventsHandler(AccountCreated)
export class OnAccountCreatedHandler implements IEventHandler<AccountCreated> {
  handle(event: AccountCreated) {
    Logger.log(`Account created: ${event.aggregateId}`);
  }
}
