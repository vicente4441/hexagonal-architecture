import { Module } from '@nestjs/common';
import { NotificationsController } from './api-http/controllers/notifications.controller';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from './database/write-models/notification.entity';
import { NotificationRepository } from '../core/domain/ports/notification-repository';
import { NotificationAdapter } from './adapters/notification.adapter';
import { NotificationViewEntity } from './database/read-models/notification.view';
import { NotificationViewRepository } from '../core/application/ports/notification-view-repository';
import { NotificationViewAdapter } from './adapters/notification-view.adapter';
import { CommandHandlers, QueryHandlers } from '../core/application';
import { ProjectionHandlers } from '../core/application/projections';
import { EventHandlers } from './event-handlers';

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([NotificationEntity, NotificationViewEntity]),
  ],
  controllers: [NotificationsController],
  providers: [
    {
      provide: NotificationRepository,
      useClass: NotificationAdapter,
    },
    {
      provide: NotificationViewRepository,
      useClass: NotificationViewAdapter,
    },
    ...CommandHandlers,
    ...QueryHandlers,
    ...EventHandlers,
    ...ProjectionHandlers,
  ],
})
export class InfraestructureModule {}
