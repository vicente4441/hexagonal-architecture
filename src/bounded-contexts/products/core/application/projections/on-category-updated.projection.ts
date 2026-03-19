import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { CategoryUpdated } from '../../domain/events/category/category-updated';
import { ProductViewRepository } from '../ports/product-view.repository';

@EventsHandler(CategoryUpdated)
export class OnCategoryUpdatedProjection implements IEventHandler<CategoryUpdated> {
  constructor(private readonly productViewRepository: ProductViewRepository) {}

  async handle(event: CategoryUpdated) {
    await this.productViewRepository.updateCategoryName(
      event.aggregateId,
      event.name,
    );
  }
}
