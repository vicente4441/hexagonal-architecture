import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ProductViewRepository } from '../ports/product-view.repository';
import { ProductStatusUpdated } from '../../domain/events/product/product-status-updated';

@EventsHandler(ProductStatusUpdated)
export class OnProductStatusUpdatedProjection implements IEventHandler<ProductStatusUpdated> {
  constructor(private readonly productViewRepository: ProductViewRepository) {}

  async handle(event: ProductStatusUpdated) {
    console.log(event);

    await this.productViewRepository.updateStatus(
      event.aggregateId,
      event.actorId,
      event.status,
    );
  }
}
