import { Command } from '@nestjs/cqrs';

export class CreateOrderCommand extends Command<{ id: string }> {
  constructor(
    readonly productId: string,
    readonly userId: string,
    readonly receptorId: string,
  ) {
    super();
  }
}
