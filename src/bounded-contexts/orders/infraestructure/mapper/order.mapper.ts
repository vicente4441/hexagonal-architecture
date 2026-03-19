import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Order } from '../../core/domain/order';
import { OrderEntity } from '../database/write-models/order.entity';
import { Status } from '../../core/domain/value-objects/status';

export class OrderMapper {
  static toDomain(order: OrderEntity) {
    return Order.hydrate(
      Uuid.fromString(order.id),
      Uuid.fromString(order.productId),
      Uuid.fromString(order.transmitterId),
      Uuid.fromString(order.receptorId),
      Status.fromString(order.status),
      order.createdAt,
    );
  }
}
