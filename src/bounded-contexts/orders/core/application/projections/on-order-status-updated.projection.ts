import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderViewRepository } from '../ports/order-view.repository';
import { OrderStatusUpdated } from '../../domain/events/order-status-updated';

@EventsHandler(OrderStatusUpdated)
export class OnOrderStatusUpdatedProjection implements IEventHandler<OrderStatusUpdated> {
  constructor(private readonly orderViewRepository: OrderViewRepository) {}
  async handle(event: OrderStatusUpdated) {
    await this.orderViewRepository.updateStatus(
      event.aggregateId,
      event.status,
    );
  }
}
