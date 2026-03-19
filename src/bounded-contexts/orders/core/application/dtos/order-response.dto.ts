import { OrderViewEntity } from 'src/bounded-contexts/orders/infraestructure/database/read-models/order-view.entity';

export class OrderResponseDto {
  constructor(
    readonly id: string,
    readonly transmitterId: string,
    readonly receptorId: string,
    readonly productName: string,
    readonly productListingType: string,
    readonly transmitterUsername: string,
    readonly status: string,
    readonly createdAt: Date,
  ) {}

  static fromView(order: OrderViewEntity) {
    return new OrderResponseDto(
      order.id,
      order.transmitterId,
      order.receptorId,
      order.productName,
      order.productListingType,
      order.transmitterUsername,
      order.status,
      order.createdAt,
    );
  }
}
