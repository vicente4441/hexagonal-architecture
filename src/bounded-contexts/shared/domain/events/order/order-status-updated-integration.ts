import { DomainEvent } from '../../interfaces/events/event.interface';
import { Uuid } from '../../value-objects/uuid';

export interface IOrderMetadata {
  actorId: string;
  transmitterId: string;
  receptorId: string;
  transmitterUsername: string;
  receptorUsername: string;
  productId: string;
  productListingType: string;
  productName: string;
  status: string;
}

export class OrderStatusUpdatedIntegration implements DomainEvent {
  readonly eventType: string = 'OrderStatusUpdatedIntegration';
  readonly eventId: string;
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: IOrderMetadata,
  ) {
    this.eventId = Uuid.generate().toString();
    this.ocurredOn = new Date();
  }
}
