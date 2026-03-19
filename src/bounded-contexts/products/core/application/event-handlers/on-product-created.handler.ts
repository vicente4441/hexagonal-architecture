import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { ProductCreated } from '../../domain/events/product/product-created';

@EventsHandler(ProductCreated)
export class OnProductCreatedHandler implements IEventHandler<ProductCreated> {
  handle(event: ProductCreated) {
    Logger.log(`Product created: ${event.aggregateId}`);
  }
}
