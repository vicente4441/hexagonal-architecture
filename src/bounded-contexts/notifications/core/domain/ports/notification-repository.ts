import { Notification } from '../notification';

export abstract class NotificationRepository {
  abstract save(notification: Notification): Promise<Notification>;
  abstract delete(id: string, userId: string): Promise<void>;
  abstract findById(id: string, userId: string): Promise<Notification | null>;
}
