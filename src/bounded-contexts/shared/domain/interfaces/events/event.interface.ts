export interface DomainEvent {
  readonly eventId: string;
  readonly ocurredOn: Date;
  readonly aggregateId: string;
  readonly eventType: string;
}
