import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindAllOrdersQuery } from './find-all-orders.query';
import { OrderViewRepository } from '../../ports/order-view.repository';
import { OrderResponseDto } from '../../dtos/order-response.dto';

@QueryHandler(FindAllOrdersQuery)
export class FindAllOrdersHandler implements IQueryHandler<FindAllOrdersQuery> {
  constructor(private readonly orderViewRepository: OrderViewRepository) {}

  async execute(query: FindAllOrdersQuery) {
    const orders = await this.orderViewRepository.findAll(query.userId);

    return orders.map((o) => OrderResponseDto.fromView(o));
  }
}
