import { InjectRepository } from '@nestjs/typeorm';
import { NotificationRepository } from '../../core/domain/ports/notification-repository';
import { NotificationEntity } from '../database/write-models/notification.entity';
import { Repository } from 'typeorm';
import { Notification } from '../../core/domain/notification';
import { NotificationMapper } from '../mappers/notification.mapper';

export class NotificationAdapter implements NotificationRepository {
  constructor(
    @InjectRepository(NotificationEntity)
    private readonly notificationRepository: Repository<NotificationEntity>,
  ) {}

  async save(notification: Notification): Promise<Notification> {
    const notificationProps = notification.toPrimitives();

    const notificationCreated =
      this.notificationRepository.create(notificationProps);

    const savedNotification =
      await this.notificationRepository.save(notificationCreated);

    return NotificationMapper.toDomain(savedNotification);
  }

  async delete(id: string, userId: string): Promise<void> {
    await this.notificationRepository.delete({
      id,
      receptorId: userId,
    });
  }

  async findById(id: string, userId: string): Promise<Notification | null> {
    const notification = await this.notificationRepository.findOneBy({
      id,
      receptorId: userId,
    });

    if (!notification) return null;

    return NotificationMapper.toDomain(notification);
  }
}
