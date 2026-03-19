import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { IProductMetadata } from 'src/bounded-contexts/shared/domain/interfaces/events/product/product-created-metadata.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class ProductCreated implements DomainEvent {
  readonly eventId: string;
  readonly ocurredOn: Date;
  readonly eventType: string = 'productCreated';

  constructor(
    readonly aggregateId: string,
    readonly metadata: IProductMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
