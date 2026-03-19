import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { IProductCreatedMetadata } from '../interfaces/product-created-metadata.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export class ProductCreatedToView implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'ReviewCreatedToView';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: IProductCreatedMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
