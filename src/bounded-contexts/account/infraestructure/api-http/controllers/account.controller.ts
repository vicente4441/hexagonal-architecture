import { Body, Controller, Get, HttpCode, Patch, Post } from '@nestjs/common';
import {
  LogInDto,
  RegisterDto,
  UpdateDetailsDto,
  UpdateEmailDto,
  UpdatePasswordDto,
} from './dtos/account.dto';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateAccountCommand } from 'src/bounded-contexts/account/core/application/commands/create-account/create-account.command';
import {
  AccountResponseDto,
  GetMeResponseDto,
} from './dtos/account-response.dto';
import { Public } from 'src/bounded-contexts/shared/infraestructure/decorators/public.decorator';
import { LoginCommand } from 'src/bounded-contexts/account/core/application/commands/login/login.command';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { GetMeQuery } from 'src/bounded-contexts/account/core/application/queries/get-me/get-me.query';
import { UpdateDetailsCommand } from 'src/bounded-contexts/account/core/application/commands/update-details/update-details.command';
import { UpdateEmailCommand } from 'src/bounded-contexts/account/core/application/commands/update-email/update-email.command';
import { UpdatePasswordCommand } from 'src/bounded-contexts/account/core/application/commands/update-password/update-password.command';

@Controller('accounts')
export class AccountController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get('me')
  @HttpCode(200)
  async getMe(@AuthUser() user: TAuthUser): Promise<GetMeResponseDto> {
    return await this.queryBus.execute(new GetMeQuery(user.id));
  }

  @Public()
  @Post('register')
  @HttpCode(201)
  async register(@Body() body: RegisterDto): Promise<AccountResponseDto> {
    return await this.commandBus.execute(
      new CreateAccountCommand(
        body.username,
        body.email,
        body.birthdate,
        body.gender,
        body.role,
        body.password,
      ),
    );
  }

  @Public()
  @Post('login')
  async logIn(@Body() body: LogInDto): Promise<AccountResponseDto> {
    return await this.commandBus.execute(
      new LoginCommand(body.email, body.password),
    );
  }

  @Patch('details')
  async updateDetails(
    @AuthUser() user: TAuthUser,
    @Body() body: UpdateDetailsDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateDetailsCommand(user.id, body.username, body.gender),
    );
  }

  @Patch('email')
  async updateEmail(
    @AuthUser() user: TAuthUser,
    @Body() body: UpdateEmailDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateEmailCommand(user.id, body.email),
    );
  }

  @Patch('password')
  async updatePassword(
    @AuthUser() user: TAuthUser,
    @Body() body: UpdatePasswordDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdatePasswordCommand(user.id, body.password),
    );
  }
}
