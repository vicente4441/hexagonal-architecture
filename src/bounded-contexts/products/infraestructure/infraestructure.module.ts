import { DynamicModule, Module } from '@nestjs/common';
import { ProductAdapter } from './adapters/product.adapter';
import { ProductController } from './api-http/controllers/product/product.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './database/write-models/product.entity';
import { ProductRepository } from '../core/domain/ports/product-repository';
import { CqrsModule } from '@nestjs/cqrs';
import { LikeLookupEntity } from './database/read-models/like-lookup.entity';
import { LikeLookupAdapter } from './adapters/like-lookup.adapter';
import { ProductViewAdapter } from './adapters/product-view.adapter';
import { ProductViewEntity } from './database/read-models/product-view.entity';
import { LikeLookupRepository } from '../core/application/ports/like-lookup.repository';
import { ProductViewRepository } from '../core/application/ports/product-view.repository';
import { CategoryRepository } from '../core/domain/ports/category-repository';
import { CategoryAdapter } from './adapters/category.adapter';
import { CategoryReadRepository } from '../core/application/ports/category-read.repository';
import { CategoryReadAdapter } from './adapters/category-read.adapter';
import { CategoryEntity } from './database/write-models/category.entity';
import { CategoryController } from './api-http/controllers/category/category.controller';
import {
  CommandHandlers,
  EventHandlers,
  ProjectionHandlers,
  QueryHandlers,
} from '../core/application';
import { AccountLookupRepository } from '../core/application/ports/account-lookup.repository';
import { AccountLookupAdapter } from './adapters/account-lookup.adapter';
import { AccountLookupEntity } from './database/write-models/account-lookup.entity';

@Module({})
export class InfraestructureModule {
  static register(): DynamicModule {
    return {
      module: InfraestructureModule,
      imports: [
        CqrsModule,
        TypeOrmModule.forFeature([
          ProductEntity,
          LikeLookupEntity,
          ProductViewEntity,
          CategoryEntity,
          AccountLookupEntity,
        ]),
      ],
      controllers: [ProductController, CategoryController],
      providers: [
        {
          provide: ProductRepository,
          useClass: ProductAdapter,
        },
        {
          provide: LikeLookupRepository,
          useClass: LikeLookupAdapter,
        },
        {
          provide: ProductViewRepository,
          useClass: ProductViewAdapter,
        },
        {
          provide: CategoryRepository,
          useClass: CategoryAdapter,
        },
        {
          provide: CategoryReadRepository,
          useClass: CategoryReadAdapter,
        },
        {
          provide: AccountLookupRepository,
          useClass: AccountLookupAdapter,
        },
        ...CommandHandlers,
        ...QueryHandlers,
        ...EventHandlers,
        ...ProjectionHandlers,
      ],
    };
  }
}
