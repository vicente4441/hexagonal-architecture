import { InjectRepository } from '@nestjs/typeorm';
import { OrderRepository } from '../../core/domain/ports/order-repository';
import { OrderEntity } from '../database/write-models/order.entity';
import { Repository } from 'typeorm';
import { Order } from '../../core/domain/order';
import { OrderMapper } from '../mapper/order.mapper';

export class OrderAdapter extends OrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
  ) {
    super();
  }

  async save(order: Order): Promise<void> {
    const orderProps = order.toPrimitives();

    const orderCreated = this.orderRepository.create(orderProps);

    await this.orderRepository.save(orderCreated);
  }

  async existingProductOrder(
    transmitterId: string,
    productId: string,
  ): Promise<boolean> {
    const existingOrder = await this.orderRepository.findOneBy({
      transmitterId,
      productId,
    });

    return !!existingOrder;
  }

  async delete(id: string, userId: string): Promise<void> {
    await this.orderRepository.delete([
      { id, receptorId: userId },
      { id, transmitterId: userId },
    ]);
  }

  async findById(id: string): Promise<Order | null> {
    const order = await this.orderRepository.findOneBy({ id });

    if (!order) return null;

    return OrderMapper.toDomain(order);
  }

  async findByIdForReceptor(id: string, userId: string): Promise<Order | null> {
    const order = await this.orderRepository.findOneBy([
      { id, receptorId: userId },
    ]);

    if (!order) return null;

    return OrderMapper.toDomain(order);
  }
}
