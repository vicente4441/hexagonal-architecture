import { Expose } from 'class-transformer';

export class FindResponseDto {
  @Expose()
  id: string;

  @Expose()
  receptorId: string;

  @Expose()
  transmitterUsername: string;

  @Expose()
  rating: number;

  @Expose()
  comment: string;

  @Expose()
  createdAt: Date;
}
