import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { UpdateProductStatusCommand } from './update-product-status.command';
import { ProductRepository } from '../../../domain/ports/product-repository';
import { Status } from '../../../domain/value-objects/status';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

@CommandHandler(UpdateProductStatusCommand)
export class UpdateProductStatusHandler implements ICommandHandler<UpdateProductStatusCommand> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateProductStatusCommand) {
    const { id, userId, status } = command;

    const product = await this.productRepository.findByIdAndUserId(id, userId);

    if (!product) {
      throw new NotFoundException('Product');
    }

    product.changeStatus(Uuid.fromString(userId), Status.fromString(status));

    await this.productRepository.save(product);

    const events = product.pullDomainEvents();

    await this.eventBus.publishAll(events);
  }
}
