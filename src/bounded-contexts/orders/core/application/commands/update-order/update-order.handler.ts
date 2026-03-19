import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { OrderRepository } from '../../../domain/ports/order-repository';
import { UpdateOrderCommand } from './update-order.command';
import { Status } from '../../../domain/value-objects/status';
import { OrderStatusUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-status-updated-integration';
import { ProductLookupRepository } from '../../ports/product-lookup.repository';
import { AccountLookupRepository } from '../../ports/account-lookup.repository';
import { NotFoundException } from '@nestjs/common';

@CommandHandler(UpdateOrderCommand)
export class UpdateOrderHandler implements ICommandHandler<UpdateOrderCommand> {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductLookupRepository,
    private readonly accountRepository: AccountLookupRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateOrderCommand): Promise<any> {
    const order = await this.orderRepository.findByIdForReceptor(
      command.id,
      command.userId,
    );

    if (!order) throw new NotFoundException('Order');

    const orderProps = order.toPrimitives();

    const [product, transmitter, receptor] = await Promise.all([
      this.productRepository.findByIdAndUserId(
        orderProps.productId,
        orderProps.receptorId,
      ),
      this.accountRepository.findById(orderProps.transmitterId),
      this.accountRepository.findById(orderProps.receptorId),
    ]);

    if (!product) throw new NotFoundException('Product');

    if (!transmitter) throw new NotFoundException('Transmitter');

    if (!receptor) throw new NotFoundException('Receptor');

    order.changeStatus(Status.create(command.status));

    await this.orderRepository.save(order);

    const events = order.pullDomainEvents();

    await this.eventBus.publishAll(events);

    const metadata = {
      actorId: command.userId,
      transmitterId: orderProps.transmitterId,
      receptorId: orderProps.receptorId,
      transmitterUsername: transmitter.username,
      productId: orderProps.productId,
      productName: product.name,
      status: command.status,
      productListingType: product.listingType,
      receptorUsername: receptor.username,
    };

    await this.eventBus.publish(
      new OrderStatusUpdatedIntegration(orderProps.id, metadata),
    );
  }
}
