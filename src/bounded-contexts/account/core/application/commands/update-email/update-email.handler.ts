import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateEmailCommand } from './update-email.command';
import { AccountRepository } from '../../../domain/ports/account-repository';
import { Email } from '../../../domain/value-objects/email';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@CommandHandler(UpdateEmailCommand)
export class UpdateEmailHandler implements ICommandHandler<UpdateEmailCommand> {
  constructor(private readonly accountRepository: AccountRepository) {}

  async execute(command: UpdateEmailCommand): Promise<void> {
    const account = await this.accountRepository.findById(command.id);

    if (!account) throw new NotFoundException('Account');

    account.changeEmail(Email.create(command.email));

    return await this.accountRepository.save(account);
  }
}
