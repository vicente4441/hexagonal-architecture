import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

export interface IProductDetailsMetadata {
  actorId: string;
  categoryId: string;
  categoryName: string;
  name: string;
  price: number;
}

export class ProductDetailsUpdated implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'ProductDetailsUpdated';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: IProductDetailsMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
