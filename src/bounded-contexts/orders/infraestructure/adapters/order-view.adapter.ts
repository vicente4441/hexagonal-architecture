import { InjectRepository } from '@nestjs/typeorm';
import { OrderViewEntity } from '../database/read-models/order-view.entity';
import { Repository } from 'typeorm';
import { OrderViewRepository } from '../../core/application/ports/order-view.repository';
import { IOrderView } from '../../core/application/interfaces/order-view.interface';

export class OrderViewAdapter extends OrderViewRepository {
  constructor(
    @InjectRepository(OrderViewEntity)
    private readonly orderViewRepository: Repository<OrderViewEntity>,
  ) {
    super();
  }

  async findAll(userId: string): Promise<IOrderView[]> {
    return await this.orderViewRepository.find({
      where: [{ transmitterId: userId }, { receptorId: userId }],
    });
  }

  async save(orderView: IOrderView) {
    const orderViewCreated = this.orderViewRepository.create(orderView);

    await this.orderViewRepository.save(orderViewCreated);
  }

  async updateAccountUsername(userId: string, username: string): Promise<void> {
    await this.orderViewRepository.update(
      { transmitterId: userId },
      {
        transmitterUsername: username,
      },
    );
  }

  async updateStatus(id: string, status: string): Promise<void> {
    await this.orderViewRepository.update(id, {
      status,
    });
  }
}
