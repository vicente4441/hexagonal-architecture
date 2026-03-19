import { CreateNotificationHandler } from './create-notification/create-notification.handler';
import { DeleteNotificationHandler } from './delete-notification/delete-notification.handler';
import { UpdateNotificationHandler } from './update-notification/update-notification.handler';

export const CommandHandlers = [
  CreateNotificationHandler,
  DeleteNotificationHandler,
  UpdateNotificationHandler,
];
