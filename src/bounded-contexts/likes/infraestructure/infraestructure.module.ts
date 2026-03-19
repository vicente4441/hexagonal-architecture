import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { LikeRepository } from '../core/domain/ports/like-repository';
import { LikeAdapter } from './adapters/like.adapter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LikeEntity } from './database/write-models/like.entity';
import { LikeController } from './api-http/controllers/like.controller';
import { ProductLookupAdapter } from './adapters/product-lookup.adapter';
import { ProductLookupEntity } from './database/read-models/product-lookup.entity';
import { ProductLookupRepository } from '../core/application/ports/product-lookup.repository';
import { CommandHandlers, EventHandlers } from '../core/application';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([LikeEntity, ProductLookupEntity]),
  ],
  controllers: [LikeController],
  providers: [
    {
      provide: LikeRepository,
      useClass: LikeAdapter,
    },
    {
      provide: ProductLookupRepository,
      useClass: ProductLookupAdapter,
    },
    ...CommandHandlers,
    ...EventHandlers,
  ],
})
export class InfraestructureModule {}
