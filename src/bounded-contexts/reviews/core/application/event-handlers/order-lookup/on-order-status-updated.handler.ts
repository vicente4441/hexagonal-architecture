import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderStatusUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-status-updated-integration';
import { OrderLookupRepository } from '../../ports/order-lookup-repository';

@EventsHandler(OrderStatusUpdatedIntegration)
export class OnOrderStatusUpdatedHandler implements IEventHandler<OrderStatusUpdatedIntegration> {
  constructor(private readonly orderRepository: OrderLookupRepository) {}

  async handle(event: OrderStatusUpdatedIntegration) {
    await this.orderRepository.updateStatus(
      event.aggregateId,
      event.metadata.status,
    );
  }
}
