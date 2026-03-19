import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ProductDetailsUpdated } from '../../domain/events/product/product-details-updated';
import { ProductViewRepository } from '../ports/product-view.repository';

@EventsHandler(ProductDetailsUpdated)
export class OnProductDetailsUpdated implements IEventHandler<ProductDetailsUpdated> {
  constructor(private readonly productViewRepository: ProductViewRepository) {}

  async handle(event: ProductDetailsUpdated) {
    await this.productViewRepository.updateDetails(
      event.aggregateId,
      event.metadata.actorId,
      event.metadata.name,
      event.metadata.categoryId,
      event.metadata.categoryName,
      event.metadata.price,
    );
  }
}
