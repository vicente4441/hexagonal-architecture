import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ProductCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/product/product-created-integration';
import { ProductLookupRepository } from '../../ports/product-lookup.repository';

@EventsHandler(ProductCreatedIntegration)
export class OnProductCreatedHandler implements IEventHandler<ProductCreatedIntegration> {
  constructor(private readonly productRepository: ProductLookupRepository) {}

  async handle(event: ProductCreatedIntegration) {
    const productCreated = {
      id: event.aggregateId,
      ...event.metadata,
    };

    await this.productRepository.save(productCreated);
  }
}
