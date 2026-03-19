import { DomainEvent } from '../../interfaces/events/event.interface';
import { IProductMetadata } from '../../interfaces/events/product/product-created-metadata.interface';
import { Uuid } from '../../value-objects/uuid';

export class ProductCreatedIntegration implements DomainEvent {
  readonly eventId: string;
  readonly ocurredOn: Date;
  readonly eventType: string = 'ProductCreatedIntegration';
  constructor(
    readonly aggregateId: string,
    readonly metadata: IProductMetadata,
  ) {
    this.ocurredOn = new Date();
    this.eventId = Uuid.generate().toString();
  }
}
