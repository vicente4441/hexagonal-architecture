import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'review_order_lookup' })
export class OrderLookupEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  status: string;
}
