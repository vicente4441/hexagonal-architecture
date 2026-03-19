import { DomainEvent } from './interfaces/events/event.interface';

export abstract class AggregateRoot {
  private domainEvents: DomainEvent[] = [];

  protected addDomainEvent(domainEvent: DomainEvent): void {
    this.domainEvents.push(domainEvent);
  }

  pullDomainEvents(): DomainEvent[] {
    const events = this.domainEvents.slice();
    this.domainEvents = [];
    return events;
  }

  hasDomainEvents(): boolean {
    return this.domainEvents.length > 0;
  }
}
