import { InjectRepository } from '@nestjs/typeorm';
import { NotificationViewEntity } from '../database/read-models/notification.view';
import { Repository } from 'typeorm';
import { NotificationViewRepository } from '../../core/application/ports/notification-view-repository';
import { INotificationView } from '../../core/application/interfaces/notification-view.interface';

export class NotificationViewAdapter implements NotificationViewRepository {
  constructor(
    @InjectRepository(NotificationViewEntity)
    private readonly notificationViewRepository: Repository<NotificationViewEntity>,
  ) {}

  async findAll(receptorId: string): Promise<INotificationView[]> {
    return await this.notificationViewRepository.find({
      where: { receptorId: receptorId },
    });
  }

  async save(notification: INotificationView): Promise<INotificationView> {
    return await this.notificationViewRepository.save(notification);
  }

  async updateReadNotification(
    id: string,
    userId: string,
    read: boolean,
  ): Promise<void> {
    await this.notificationViewRepository.update(
      { id, receptorId: userId },
      { read },
    );
  }

  async remove(id: string, userId: string): Promise<void> {
    await this.notificationViewRepository.softDelete({
      id,
      receptorId: userId,
    });
  }

  async updateAccountUsername(userId: string, username: string): Promise<void> {
    await this.notificationViewRepository.update(
      { transmitterId: userId },
      { transmitterUsername: username },
    );
  }
}
