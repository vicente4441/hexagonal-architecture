import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ProductViewRepository } from '../ports/product-view.repository';
import { Logger } from '@nestjs/common';
import { ProductCreatedToView } from '../events/product-created-to-view.event';

@EventsHandler(ProductCreatedToView)
export class OnProductCreatedToViewProjection implements IEventHandler<ProductCreatedToView> {
  constructor(private readonly productViewRepository: ProductViewRepository) {}

  async handle(event: ProductCreatedToView) {
    try {
      const productView = {
        id: event.aggregateId,
        userId: event.metadata.userId,
        categoryId: event.metadata.categoryId,
        username: event.metadata.username,
        name: event.metadata.name,
        price: event.metadata.price,
        listingType: event.metadata.listingType,
        categoryName: event.metadata.categoryName,
        status: event.metadata.status,
        createdAt: event.metadata.createdAt,
      };

      await this.productViewRepository.save(productView);
    } catch (error) {
      Logger.error(
        `Error al manejar el evento ProductCreated: ${error}`,
        'OnProductCreatedHandler',
      );
    }
  }
}
