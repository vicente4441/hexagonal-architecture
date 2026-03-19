import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { ProductUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/product/product-updated-integration';
import { ProductLookupRepository } from '../../ports/product-lookup.repository';

@EventsHandler(ProductUpdatedIntegration)
export class OnProductUpdatedHandler implements IEventHandler<ProductUpdatedIntegration> {
  constructor(private readonly productRepository: ProductLookupRepository) {}

  async handle(event: ProductUpdatedIntegration) {
    await this.productRepository.updateProduct(
      event.aggregateId,
      event.metadata,
    );
  }
}
