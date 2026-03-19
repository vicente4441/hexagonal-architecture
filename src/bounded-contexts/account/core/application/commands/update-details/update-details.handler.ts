import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { UpdateDetailsCommand } from './update-details.command';
import { AccountRepository } from '../../../domain/ports/account-repository';
import { Username } from '../../../domain/value-objects/username';
import { Gender } from '../../../domain/value-objects/gender';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@CommandHandler(UpdateDetailsCommand)
export class UpdateDetailsHandler implements ICommandHandler<UpdateDetailsCommand> {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateDetailsCommand): Promise<void> {
    const account = await this.accountRepository.findById(command.id);

    if (!account) throw new NotFoundException('Account');

    account.changeDetails(
      Username.create(command.username),
      Gender.create(command.gender),
    );

    await this.accountRepository.save(account);

    await this.eventBus.publish(
      new AccountUpdatedIntegration(command.id, command.username),
    );
  }
}
