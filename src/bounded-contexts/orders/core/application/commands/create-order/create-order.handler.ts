import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreateOrderCommand } from './create-order.command';
import { OrderRepository } from '../../../domain/ports/order-repository';
import { Order } from '../../../domain/order';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { ProductLookupRepository } from '../../ports/product-lookup.repository';
import { OrderCreatedToView } from '../../events/order-created-to-view.handler';
import { Status } from '../../../domain/value-objects/status';
import { OrderStatus } from 'src/bounded-contexts/shared/constants';
import { OrderCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/order/order-created-integration';
import { AccountLookupRepository } from '../../ports/account-lookup.repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { AlreadyExistsException } from 'src/bounded-contexts/shared/domain/exceptions/already-exists-exception';

@CommandHandler(CreateOrderCommand)
export class CreateOrderHandler implements ICommandHandler<CreateOrderCommand> {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productLookupRepository: ProductLookupRepository,
    private readonly accountLookupRepository: AccountLookupRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateOrderCommand): Promise<any> {
    const [product, receptor, transmitter] = await Promise.all([
      this.productLookupRepository.findByIdAndUserId(
        command.productId,
        command.receptorId,
      ),
      this.accountLookupRepository.findById(command.receptorId),
      this.accountLookupRepository.findById(command.userId),
    ]);

    if (!transmitter) throw new NotFoundException('Transmitter');

    if (!receptor) throw new NotFoundException('Receptor');

    if (!product) throw new NotFoundException('Product');

    const existingProductOrder =
      await this.orderRepository.existingProductOrder(
        command.userId,
        command.productId,
      );

    if (existingProductOrder) throw new AlreadyExistsException('Order');

    const order = Order.create(
      Uuid.generate(),
      Uuid.fromString(command.productId),
      Uuid.fromString(command.userId),
      Uuid.fromString(command.receptorId),
      Status.fromString(OrderStatus.PENDING),
      new Date(),
    );

    const orderProps = order.toPrimitives();

    await this.orderRepository.save(order);

    const metadata = {
      actorId: command.userId,
      transmitterId: command.userId,
      receptorId: command.receptorId,
      transmitterUsername: transmitter.username,
      productId: command.productId,
      productName: product.name,
      status: OrderStatus.PENDING,
      productListingType: product.listingType,
    };

    const events = order.pullDomainEvents();

    await this.eventBus.publishAll(events);

    await this.eventBus.publish(
      new OrderCreatedIntegration(orderProps.id, metadata),
    );

    await this.eventBus.publish(
      new OrderCreatedToView(orderProps.id, {
        transmitterId: orderProps.transmitterId,
        receptorId: command.receptorId,
        transmitterUsername: transmitter.username,
        productName: product.name,
        status: OrderStatus.PENDING,
        productListingType: product.listingType,
        createdAt: orderProps.createdAt,
      }),
    );

    return { id: orderProps.id };
  }
}
