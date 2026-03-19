import { InjectRepository } from '@nestjs/typeorm';
import {
  IResponseOrderLookup,
  OrderLookupRepository,
} from '../../core/application/ports/order-lookup-repository';
import { OrderLookupEntity } from '../database/read-models/order-lookup.entity';
import { Repository } from 'typeorm';

export class ReviewOrderLookupAdapter extends OrderLookupRepository {
  constructor(
    @InjectRepository(OrderLookupEntity)
    private readonly orderLookupRepository: Repository<OrderLookupEntity>,
  ) {
    super();
  }
  async findById(orderId: string): Promise<IResponseOrderLookup | null> {
    return await this.orderLookupRepository.findOneBy({ id: orderId });
  }

  async save(order: IResponseOrderLookup): Promise<void> {
    const orderCreated = this.orderLookupRepository.create(order);

    await this.orderLookupRepository.save(orderCreated);
  }

  async updateStatus(id: string, status: string): Promise<void> {
    await this.orderLookupRepository.update(id, { status });
  }
}
