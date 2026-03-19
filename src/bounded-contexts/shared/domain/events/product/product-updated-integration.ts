import { IProductUpdatedMetadata } from '../../interfaces/events/product/product-updated-metadata.interface';
import { Uuid } from '../../value-objects/uuid';

export class ProductUpdatedIntegration {
  readonly eventId: string;
  readonly eventType: string = 'ProductUpdatedIntegration';
  readonly ocurredOn: Date;
  constructor(
    readonly aggregateId: string,
    readonly metadata: IProductUpdatedMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
