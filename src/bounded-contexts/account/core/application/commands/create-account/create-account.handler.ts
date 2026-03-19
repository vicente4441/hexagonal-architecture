import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreateAccountCommand } from './create-account.command';
import { Account } from 'src/bounded-contexts/account/core/domain/account';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Email } from 'src/bounded-contexts/account/core/domain/value-objects/email';
import { AccountRepository } from 'src/bounded-contexts/account/core/domain/ports/account-repository';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { Password } from 'src/bounded-contexts/account/core/domain/value-objects/password';
import { PasswordHash } from 'src/bounded-contexts/account/core/domain/value-objects/passwordHash';
import { Role } from '../../../domain/value-objects/role';
import { Username } from '../../../domain/value-objects/username';
import { Birthdate } from '../../../domain/value-objects/birthdate';
import { Gender } from '../../../domain/value-objects/gender';
import { AccountReadRepository } from '../../ports/account-read.repository';
import { AccountCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-created-integration';
import { AlreadyExistsException } from 'src/bounded-contexts/shared/domain/exceptions/already-exists-exception';
import { IAccesTokenResponse } from '../../interfaces/account-read.interface';

@CommandHandler(CreateAccountCommand)
export class CreateAccountHandler implements ICommandHandler<CreateAccountCommand> {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly accountReadRepository: AccountReadRepository,
    private readonly eventBus: EventBus,
    private readonly jwtService: JwtService,
  ) {}

  async execute(command: CreateAccountCommand): Promise<IAccesTokenResponse> {
    const passwordValidate = Password.create(command.password);
    const emailValidate = Email.create(command.email);

    const emailExists = await this.accountReadRepository.existsByEmail(
      emailValidate.toString(),
    );

    if (emailExists) {
      throw new AlreadyExistsException(command.email);
    }

    const passwordHashed = await bcrypt.hash(passwordValidate.toString(), 10);

    const account = Account.create(
      Uuid.generate(),
      emailValidate,
      Username.create(command.username),
      Birthdate.create(command.birthdate),
      Gender.create(command.gender),
      Role.create(command.role),
      PasswordHash.create(passwordHashed),
      new Date(),
    );

    await this.accountRepository.save(account);

    const events = account.pullDomainEvents();

    await this.eventBus.publishAll(events);

    const accountProps = account.toPrimitives();

    await this.eventBus.publish(
      new AccountCreatedIntegration(
        accountProps.id,
        accountProps.username,
        accountProps.role,
      ),
    );

    const payload: {
      sub: string;
      username: string;
      role: string;
    } = {
      sub: accountProps.id,
      username: accountProps.username,
      role: accountProps.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
