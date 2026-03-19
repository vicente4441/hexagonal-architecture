import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Type } from './value-objects/type';
import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { NotificationCreated } from './events/notification-created';
import { NotificationUpdated } from './events/notification-updated';
import { NotificationDeleted } from './events/notification-deleted';

export class Notification extends AggregateRoot {
  constructor(
    private readonly id: Uuid,
    private read: boolean,
    private readonly type: Type,
    private readonly transmitterId: Uuid,
    private readonly receptorId: Uuid,
    private readonly orderId: Uuid,
    private readonly productId: Uuid,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(
    id: Uuid,
    read: boolean,
    type: Type,
    transmitterId: Uuid,
    receptorId: Uuid,
    orderId: Uuid,
    productId: Uuid,
    createdAt: Date,
  ) {
    const notification = new Notification(
      id,
      read,
      type,
      transmitterId,
      receptorId,
      orderId,
      productId,
      createdAt,
    );

    notification.addDomainEvent(
      new NotificationCreated(
        id.toString(),
        read,
        type.toString(),
        transmitterId.toString(),
        receptorId.toString(),
        productId.toString(),
        orderId.toString(),
        createdAt,
      ),
    );

    return notification;
  }

  static hydration(
    id: Uuid,
    read: boolean,
    type: Type,
    transmitterId: Uuid,
    receptorId: Uuid,
    orderId: Uuid,
    productId: Uuid,
    createdAt: Date,
  ) {
    return new Notification(
      id,
      read,
      type,
      transmitterId,
      receptorId,
      orderId,
      productId,
      createdAt,
    );
  }

  changeRead(read: boolean) {
    this.read = read;

    this.addDomainEvent(
      new NotificationUpdated(
        this.id.toString(),
        this.receptorId.toString(),
        this.read,
      ),
    );
  }

  delete(id: Uuid, userId: Uuid) {
    this.addDomainEvent(
      new NotificationDeleted(id.toString(), userId.toString()),
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      type: this.type.toString(),
      read: this.read,
      transmitterId: this.transmitterId.toString(),
      receptorId: this.receptorId.toString(),
      orderId: this.orderId.toString(),
      productId: this.productId.toString(),
      createdAt: this.createdAt,
    };
  }
}
