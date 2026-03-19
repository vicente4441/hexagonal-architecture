import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { NotificationViewRepository } from '../ports/notification-view-repository';

@EventsHandler(AccountUpdatedIntegration)
export class OnAccountUsernameUpdatedProjection implements IEventHandler<AccountUpdatedIntegration> {
  constructor(
    private readonly notificationViewRepository: NotificationViewRepository,
  ) {}

  async handle(event: AccountUpdatedIntegration) {
    await this.notificationViewRepository.updateAccountUsername(
      event.aggregateId,
      event.username,
    );
  }
}
