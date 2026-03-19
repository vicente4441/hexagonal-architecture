import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'order_views' })
export class OrderViewEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  status: string;

  @Column({ type: 'varchar' })
  productListingType: string;

  @Column({ type: 'varchar' })
  receptorId: string;

  @Column({ type: 'varchar' })
  transmitterId: string;

  @Column({ type: 'varchar' })
  productName: string;

  @Column({ type: 'varchar' })
  transmitterUsername: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
