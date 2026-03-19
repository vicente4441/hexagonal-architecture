import { Module } from '@nestjs/common';
import { ReviewController } from './api-http/controllers/review.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewEntity } from './database/write-models/review.entity';
import { OrderLookupEntity } from './database/read-models/order-lookup.entity';
import { ReviewViewEntity } from './database/read-models/review-view.entity';
import { ReviewRepository } from '../core/domain/ports/review-repository';
import { ReviewAdapter } from './adapters/review.adapter';
import { ReviewViewRepository } from '../core/application/ports/review-view-repository';
import { ReviewViewAdapter } from './adapters/review-view.adapter';
import { OrderLookupRepository } from '../core/application/ports/order-lookup-repository';
import { ReviewOrderLookupAdapter } from './adapters/order-lookup.adapter';
import { AccountLookupRepository } from '../core/application/ports/account-lookup-repository';
import { ReviewAccountLookupAdapter } from './adapters/account-lookup.adapter';
import { AccountLookupEntity } from './database/read-models/account-lookup.entity';
import {
  CommandHandlers,
  EventHandlers,
  ProjectionHandlers,
  QueryHandlers,
} from '../core/application';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      ReviewEntity,
      OrderLookupEntity,
      AccountLookupEntity,
      ReviewViewEntity,
    ]),
  ],
  controllers: [ReviewController],
  providers: [
    {
      provide: ReviewRepository,
      useClass: ReviewAdapter,
    },
    {
      provide: ReviewViewRepository,
      useClass: ReviewViewAdapter,
    },
    {
      provide: OrderLookupRepository,
      useClass: ReviewOrderLookupAdapter,
    },
    {
      provide: AccountLookupRepository,
      useClass: ReviewAccountLookupAdapter,
    },
    ...CommandHandlers,
    ...QueryHandlers,
    ...EventHandlers,
    ...ProjectionHandlers,
  ],
})
export class InfraestructureModule {}
