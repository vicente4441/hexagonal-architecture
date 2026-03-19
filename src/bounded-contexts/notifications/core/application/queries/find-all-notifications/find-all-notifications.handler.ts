import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindAllNotificationsQuery } from './find-all-notifications.query';
import { NotificationViewRepository } from '../../ports/notification-view-repository';
import { NotificationResponseDto } from '../../dtos/notification-response.dto';

@QueryHandler(FindAllNotificationsQuery)
export class FindAllNotificationsHandler implements IQueryHandler<FindAllNotificationsQuery> {
  constructor(
    private readonly notificationRepository: NotificationViewRepository,
  ) {}

  async execute(query: FindAllNotificationsQuery): Promise<any> {
    const notifications = await this.notificationRepository.findAll(
      query.userId,
    );

    return notifications.map((n) => NotificationResponseDto.fromView(n));
  }
}
