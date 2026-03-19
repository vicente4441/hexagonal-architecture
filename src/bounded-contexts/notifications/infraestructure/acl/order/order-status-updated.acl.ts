import {
  NotificationType,
  OrderStatus,
} from 'src/bounded-contexts/shared/constants';
import { OrderStatusUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-status-updated-integration';

export class OrderStatusUpdatedACL {
  static fromIntegrationEvent(event: OrderStatusUpdatedIntegration) {
    const transmitterId = event.metadata.actorId;

    const receptorId =
      event.metadata.actorId === event.metadata.transmitterId
        ? event.metadata.receptorId
        : event.metadata.transmitterId;

    const transmitterUsername =
      event.metadata.actorId === event.metadata.transmitterId
        ? event.metadata.transmitterId
        : event.metadata.receptorUsername;

    const type =
      (event.metadata.status as OrderStatus) === OrderStatus.ACCEPTED
        ? NotificationType.ORDER_ACCEPTED
        : NotificationType.ORDER_DECLINED;

    return {
      read: false,
      type,
      transmitterUsername,
      receptorId,
      transmitterId,
      productName: event.metadata.productName,
      orderId: event.aggregateId,
      productListingType: event.metadata.productListingType,
      productId: event.metadata.productId,
    };
  }
}
