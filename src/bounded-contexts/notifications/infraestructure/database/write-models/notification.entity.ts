import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'notifications' })
export class NotificationEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'boolean' })
  read: boolean;

  @Column({ type: 'varchar' })
  type: string;

  @Column({ type: 'varchar' })
  transmitterId: string;

  @Column({ type: 'varchar' })
  receptorId: string;

  @Column({ type: 'varchar' })
  productId: string;

  @Column({ type: 'varchar' })
  orderId: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
