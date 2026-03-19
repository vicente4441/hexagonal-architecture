import { NotificationViewEntity } from 'src/bounded-contexts/notifications/infraestructure/database/read-models/notification.view';

export class NotificationResponseDto {
  constructor(
    readonly id: string,
    readonly read: boolean,
    readonly type: string,
    readonly transmitterId: string,
    readonly receptorId: string,
    readonly transmitterUsername: string,
    readonly productName: string,
    readonly productListingType: string,
    readonly createdAt: Date,
  ) {}

  static fromView(notification: NotificationViewEntity) {
    return new NotificationResponseDto(
      notification.id,
      notification.read,
      notification.type,
      notification.transmitterId,
      notification.receptorId,
      notification.transmitterUsername,
      notification.productName,
      notification.productListingType,
      notification.createdAt,
    );
  }
}
