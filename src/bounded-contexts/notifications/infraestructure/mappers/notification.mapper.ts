import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { NotificationEntity } from '../database/write-models/notification.entity';
import { Notification } from '../../core/domain/notification';
import { Type } from '../../core/domain/value-objects/type';

export class NotificationMapper {
  static toDomain(notification: NotificationEntity) {
    return Notification.hydration(
      Uuid.fromString(notification.id),
      notification.read,
      Type.create(notification.type),
      Uuid.fromString(notification.transmitterId),
      Uuid.fromString(notification.receptorId),
      Uuid.fromString(notification.orderId),
      Uuid.fromString(notification.productId),
      notification.createdAt,
    );
  }

  static toPersistence(notification: Notification) {
    return notification.toPrimitives();
  }
}
