import { Module } from '@nestjs/common';
import { AccountController } from './api-http/controllers/account.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { AccountRepository } from '../core/domain/ports/account-repository';
import { AccountAdapter } from './adapter/account.adapter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountEntity } from './database/account.entity';
import { AccountReadRepository } from '../core/application/ports/account-read.repository';
import { AccountReadAdapter } from './adapter/account-read.adapter';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import type { StringValue } from 'ms';
import {
  CommandHandlers,
  EventHandlers,
  QueryHandlers,
} from '../core/application';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([AccountEntity]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('jwt.secret'),
        signOptions: { expiresIn: config.get<StringValue>('jwt.expiresIn') },
      }),
    }),
  ],
  controllers: [AccountController],
  providers: [
    {
      provide: AccountRepository,
      useClass: AccountAdapter,
    },
    {
      provide: AccountReadRepository,
      useClass: AccountReadAdapter,
    },
    ...CommandHandlers,
    ...QueryHandlers,
    ...EventHandlers,
  ],
})
export class InfraestructureModule {}
