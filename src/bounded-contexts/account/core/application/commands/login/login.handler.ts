import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { LoginCommand } from './login.command';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AccountReadRepository } from '../../ports/account-read.repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { InvalidCredentialsException } from '../../../domain/exceptions/invalid-credentials.exception';
import { IAccesTokenResponse } from '../../interfaces/account-read.interface';

@CommandHandler(LoginCommand)
export class LoginHandler implements ICommandHandler<LoginCommand> {
  constructor(
    private readonly accountReadRepository: AccountReadRepository,
    private readonly jwtService: JwtService,
  ) {}

  async execute(command: LoginCommand): Promise<IAccesTokenResponse> {
    const account = await this.accountReadRepository.getMeToLogin(
      command.email,
    );

    if (!account) throw new NotFoundException('Account');

    if (!(await bcrypt.compare(command.password, account.password)))
      throw new InvalidCredentialsException();

    const payload = {
      sub: account.id,
      username: account.username,
      role: account.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
