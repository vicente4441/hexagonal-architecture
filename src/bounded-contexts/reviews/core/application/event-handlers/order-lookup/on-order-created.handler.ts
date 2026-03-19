import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-created-integration';
import { OrderLookupRepository } from '../../ports/order-lookup-repository';

@EventsHandler(OrderCreatedIntegration)
export class OnOrderCreatedHandler implements IEventHandler<OrderCreatedIntegration> {
  constructor(private readonly orderRepository: OrderLookupRepository) {}

  async handle(event: OrderCreatedIntegration) {
    const orderCreated = {
      id: event.aggregateId,
      status: event.metadata.status,
    };

    await this.orderRepository.save(orderCreated);
  }
}
