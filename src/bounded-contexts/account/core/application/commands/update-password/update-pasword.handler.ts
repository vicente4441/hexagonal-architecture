import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdatePasswordCommand } from './update-password.command';
import { AccountRepository } from '../../../domain/ports/account-repository';
import * as bcrypt from 'bcrypt';
import { PasswordHash } from '../../../domain/value-objects/passwordHash';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@CommandHandler(UpdatePasswordCommand)
export class UpdatePasswordHandler implements ICommandHandler<UpdatePasswordCommand> {
  constructor(private readonly accountRepository: AccountRepository) {}

  async execute(command: UpdatePasswordCommand): Promise<void> {
    const account = await this.accountRepository.findById(command.id);

    if (!account) throw new NotFoundException('Account');

    const passwordHash = await bcrypt.hash(command.password, 10);

    account.changePassword(PasswordHash.create(passwordHash));

    await this.accountRepository.save(account);
  }
}
