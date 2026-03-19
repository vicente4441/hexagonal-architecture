import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from './database/write-models/order.entity';
import { OrderRepository } from '../core/domain/ports/order-repository';
import { OrderAdapter } from './adapters/order.adapter';
import { OrderController } from './api-http/controllers/order.controller';
import { ProductLookupEntity } from './database/read-models/product-lookup.entity';
import { AccountLookupEntity } from './database/read-models/account-lookup.entity';
import { OrderViewEntity } from './database/read-models/order-view.entity';
import { OrderViewAdapter } from './adapters/order-view.adapter';
import { AccountLookupAdapter } from './adapters/account-lookup.adapter';
import { OrderViewRepository } from '../core/application/ports/order-view.repository';
import { AccountLookupRepository } from '../core/application/ports/account-lookup.repository';
import { ProductLookupRepository } from '../core/application/ports/product-lookup.repository';
import { ProductLookupAdapter } from './adapters/product-lookup.adapter';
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
      OrderEntity,
      ProductLookupEntity,
      AccountLookupEntity,
      OrderViewEntity,
    ]),
  ],
  providers: [
    {
      provide: OrderRepository,
      useClass: OrderAdapter,
    },
    {
      provide: OrderViewRepository,
      useClass: OrderViewAdapter,
    },
    {
      provide: AccountLookupRepository,
      useClass: AccountLookupAdapter,
    },
    {
      provide: ProductLookupRepository,
      useClass: ProductLookupAdapter,
    },
    ...CommandHandlers,
    ...QueryHandlers,
    ...EventHandlers,
    ...ProjectionHandlers,
  ],
  controllers: [OrderController],
})
export class InfraestructureModule {}
