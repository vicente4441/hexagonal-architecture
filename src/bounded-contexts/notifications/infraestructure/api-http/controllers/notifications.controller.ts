import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FindAllNotificationsQuery } from 'src/bounded-contexts/notifications/core/application/queries/find-all-notifications/find-all-notifications.query';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { NotificationResponseDto } from './dtos/notification-response.dto';
import { DeleteNotificationCommand } from 'src/bounded-contexts/notifications/core/application/commands/delete-notification/delete-notification.command';
import { UpdateDto } from './dtos/notification.dto';
import { UpdateNotificationCommand } from 'src/bounded-contexts/notifications/core/application/commands/update-notification/update-notification.command';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Get()
  @HttpCode(200)
  async findAll(@AuthUser() user: TAuthUser): Promise<NotificationResponseDto> {
    return await this.queryBus.execute(new FindAllNotificationsQuery(user.id));
  }

  @Patch(':id')
  @HttpCode(204)
  async update(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
    @Body() body: UpdateDto,
  ) {
    await this.commandBus.execute(
      new UpdateNotificationCommand(id, user.id, body.read),
    );
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@AuthUser() user: TAuthUser, @Param('id') id: string) {
    await this.commandBus.execute(new DeleteNotificationCommand(id, user.id));
  }
}
