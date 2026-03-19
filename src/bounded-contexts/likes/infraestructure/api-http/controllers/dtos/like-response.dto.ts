import { Expose } from 'class-transformer';

export class LikeResponse {
  @Expose()
  id: string;

  @Expose()
  userId: string;

  @Expose()
  productId: string;

  @Expose()
  createdAt: Date;
}
