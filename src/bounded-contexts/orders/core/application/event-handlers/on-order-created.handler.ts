import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderCreated } from '../../domain/events/order-created';
import { Logger } from '@nestjs/common';

@EventsHandler(OrderCreated)
export class OnOrderCreatedHandler implements IEventHandler<OrderCreated> {
  handle(event: OrderCreated) {
    Logger.log(`Order created: ${event.aggregateId}`);
  }
}
