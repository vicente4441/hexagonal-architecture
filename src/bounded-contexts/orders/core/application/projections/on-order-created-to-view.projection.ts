import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { OrderViewRepository } from '../ports/order-view.repository';
import { Logger } from '@nestjs/common';
import { OrderCreatedToView } from '../events/order-created-to-view.handler';

@EventsHandler(OrderCreatedToView)
export class OnOrderCreatedToViewProjection implements IEventHandler<OrderCreatedToView> {
  constructor(private readonly orderViewRepository: OrderViewRepository) {}

  async handle(event: OrderCreatedToView) {
    try {
      await this.orderViewRepository.save({
        id: event.aggregateId,
        productName: event.metadata.productName,
        productListingType: event.metadata.productListingType,
        receptorId: event.metadata.receptorId,
        transmitterUsername: event.metadata.transmitterUsername,
        transmitterId: event.metadata.transmitterId,
        status: event.metadata.status,
        createdAt: event.metadata.createdAt,
      });
    } catch (error) {
      Logger.error(
        `Error al manejar el evento OrderCreated: ${error}`,
        'OnOrderCreatedHandler',
      );
    }
  }
}
