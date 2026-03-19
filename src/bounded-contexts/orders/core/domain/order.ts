import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { OrderCreated } from './events/order-created';
import { Status } from './value-objects/status';
import { OrderStatusUpdated } from './events/order-status-updated';

export class Order extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private readonly productId: Uuid,
    private readonly transmitterId: Uuid,
    private readonly receptorId: Uuid,
    private status: Status,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(
    id: Uuid,
    productId: Uuid,
    transmitterId: Uuid,
    receptorId: Uuid,
    status: Status,
    createdAt: Date,
  ) {
    const order = new Order(
      id,
      productId,
      transmitterId,
      receptorId,
      status,
      createdAt,
    );

    order.addDomainEvent(
      new OrderCreated(
        id.toString(),
        productId.toString(),
        transmitterId.toString(),
        receptorId.toString(),
        status.toString(),
        createdAt,
      ),
    );

    return order;
  }

  static hydrate(
    id: Uuid,
    productId: Uuid,
    transmitterId: Uuid,
    receptorId: Uuid,
    status: Status,
    createdAt: Date,
  ) {
    return new Order(
      id,
      productId,
      transmitterId,
      receptorId,
      status,
      createdAt,
    );
  }

  changeStatus(newStatus: Status) {
    this.status = newStatus;
    this.addDomainEvent(
      new OrderStatusUpdated(this.id.toString(), this.status.toString()),
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      productId: this.productId.toString(),
      transmitterId: this.transmitterId.toString(),
      receptorId: this.receptorId.toString(),
      status: this.status.toString(),
      createdAt: this.createdAt,
    };
  }
}
