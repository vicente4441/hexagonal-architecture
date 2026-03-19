import { DomainEvent } from 'src/bounded-contexts/shared/domain/interfaces/events/event.interface';
import { IOrderCreatedMetadata } from '../interfaces/order-created-metadata';

export class OrderCreatedToView implements DomainEvent {
  readonly eventId: string;
  readonly eventType: string = 'OrderCreatedToView';
  readonly ocurredOn: Date;

  constructor(
    readonly aggregateId: string,
    readonly metadata: IOrderCreatedMetadata,
  ) {}
}
