import { EventBus, EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderStatusUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-status-updated-integration';
import { ProductRepository } from '../../../domain/ports/product-repository';
import {
  OrderStatus,
  ProductStatus,
} from 'src/bounded-contexts/shared/constants';
import { Status } from '../../../domain/value-objects/status';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

@EventsHandler(OrderStatusUpdatedIntegration)
export class OnOrderStatusUpdated implements IEventHandler<OrderStatusUpdatedIntegration> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly eventBus: EventBus,
  ) {}

  async handle(event: OrderStatusUpdatedIntegration) {
    if ((event.metadata.status as OrderStatus) === OrderStatus.ACCEPTED) {
      const product = await this.productRepository.findByIdAndUserId(
        event.metadata.productId,
        event.metadata.receptorId,
      );

      if (!product) return;

      product.changeStatus(
        Uuid.fromString(event.metadata.actorId),
        Status.create(ProductStatus.SOLD),
      );

      const events = product.pullDomainEvents();

      await this.eventBus.publishAll(events);
    }
  }
}
