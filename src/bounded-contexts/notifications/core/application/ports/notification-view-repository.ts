import { INotificationView } from '../interfaces/notification-view.interface';

export abstract class NotificationViewRepository {
  abstract findAll(userId: string): Promise<INotificationView[]>;
  abstract save(notification: INotificationView): Promise<INotificationView>;
  abstract updateReadNotification(
    id: string,
    userId: string,
    read: boolean,
  ): Promise<void>;
  abstract remove(id: string, userId: string): Promise<void>;
  abstract updateAccountUsername(id: string, username: string): Promise<void>;
}
