import { Expose } from 'class-transformer';

export class NotificationResponseDto {
  @Expose()
  id: string;

  @Expose()
  message: string;

  @Expose()
  status: string;

  @Expose()
  userId: string;

  @Expose()
  otherUsername: string;

  @Expose()
  productName: string;

  @Expose()
  orderType: string;

  @Expose()
  createdAt: Date;
}
