import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  createDto,
  UpdateDetailsDto,
  UpdateStatusDto,
} from './dtos/product/product.dto';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FindAllProductsQuery } from 'src/bounded-contexts/products/core/application/queries/find-all-products/find-all-products.query';
import { CreateProductCommand } from 'src/bounded-contexts/products/core/application/commands/create-product/create-product.command';
import { ProductResponse } from './dtos/product/product-response.dto';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';

import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { FindAllMineQuery } from 'src/bounded-contexts/products/core/application/queries/find-all-mine/find-all-mine.query';
import { CreateResponseDto } from 'src/bounded-contexts/shared/infraestructure/dtos/create-response.dto';
import { OptionalAuth } from 'src/bounded-contexts/shared/infraestructure/decorators/optional-auth.decorator';
import { UpdateProductDetailsCommand } from 'src/bounded-contexts/products/core/application/commands/update-product-details/update-product-details.command';
import { UpdateProductStatusCommand } from 'src/bounded-contexts/products/core/application/commands/update-product-status/update-product-status.command';

@Controller('products')
export class ProductController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Post()
  @HttpCode(201)
  async create(
    @AuthUser() user: TAuthUser,
    @Body() body: createDto,
  ): Promise<CreateResponseDto> {
    return await this.commandBus.execute(
      new CreateProductCommand(
        user.id,
        body.name,
        body.categoryId,
        body.price,
        body.listingType,
      ),
    );
  }

  @Get()
  @OptionalAuth()
  @HttpCode(200)
  async findAll(@AuthUser() user: TAuthUser): Promise<ProductResponse[]> {
    return await this.queryBus.execute(new FindAllProductsQuery(user?.id));
  }

  @Get('me')
  @HttpCode(200)
  async findAllMe(@AuthUser() user: TAuthUser): Promise<ProductResponse[]> {
    return await this.queryBus.execute(new FindAllMineQuery(user.id));
  }

  @Patch(':id/details')
  @HttpCode(200)
  async updateDetails(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
    @Body() body: UpdateDetailsDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateProductDetailsCommand(
        id,
        user.id,
        body.name,
        body.categoryId,
        body.price,
      ),
    );
  }

  @Patch(':id/status')
  @HttpCode(200)
  async updateStatus(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
    @Body() body: UpdateStatusDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateProductStatusCommand(id, user.id, body.status),
    );
  }
}
