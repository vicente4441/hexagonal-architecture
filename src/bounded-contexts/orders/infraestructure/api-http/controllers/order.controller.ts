import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateDto, UpdateDto } from './dtos/order.dto';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateOrderCommand } from 'src/bounded-contexts/orders/core/application/commands/create-order/create-order.command';
import { CreateResponseDto } from 'src/bounded-contexts/shared/infraestructure/dtos/create-response.dto';
import { FindAllOrdersQuery } from 'src/bounded-contexts/orders/core/application/queries/find-all-orders/find-all-orders.query';
import { OrderResponseDto } from 'src/bounded-contexts/orders/core/application/dtos/order-response.dto';
import { UpdateOrderCommand } from 'src/bounded-contexts/orders/core/application/commands/update-order/update-order.command';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  @HttpCode(200)
  async findAll(@AuthUser() user: TAuthUser): Promise<OrderResponseDto> {
    return await this.queryBus.execute(new FindAllOrdersQuery(user.id));
  }

  @Post()
  @HttpCode(201)
  async create(
    @AuthUser() user: TAuthUser,
    @Body() body: CreateDto,
  ): Promise<CreateResponseDto> {
    return await this.commandBus.execute(
      new CreateOrderCommand(body.productId, user.id, body.receptorId),
    );
  }

  @Patch(':id')
  @HttpCode(204)
  async updateStatus(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
    @Body() body: UpdateDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateOrderCommand(id, user.id, body.status),
    );
  }
}
