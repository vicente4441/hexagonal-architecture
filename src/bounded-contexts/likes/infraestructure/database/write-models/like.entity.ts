import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'likes' })
export class LikeEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  userId: string;

  @Column({ type: 'varchar' })
  productId: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
