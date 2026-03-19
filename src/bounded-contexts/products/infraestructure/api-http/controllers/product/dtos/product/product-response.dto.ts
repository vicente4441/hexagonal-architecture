import { Expose } from 'class-transformer';
import { IsOptional } from 'class-validator';

export class ProductResponse {
  @Expose()
  id: string;

  @Expose()
  username: string;

  @Expose()
  name: string;

  @Expose()
  price: string;

  @Expose()
  @IsOptional()
  liked: boolean;

  @Expose()
  createdAt: Date;
}
