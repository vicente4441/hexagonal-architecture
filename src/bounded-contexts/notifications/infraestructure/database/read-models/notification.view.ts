import { Column, DeleteDateColumn, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'notifications_view' })
export class NotificationViewEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'boolean' })
  read: boolean;

  @Column({ type: 'varchar' })
  type: string;

  @Column({ type: 'uuid' })
  transmitterId: string;

  @Column({ type: 'uuid' })
  receptorId: string;

  @Column({ type: 'varchar' })
  transmitterUsername: string;

  @Column({ type: 'varchar' })
  productName: string;

  @Column({ type: 'varchar' })
  productListingType: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt?: Date;
}
