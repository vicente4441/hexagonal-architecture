import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'order_product_lookup' })
export class ProductLookupEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  listingType: string;

  @Column({ type: 'varchar' })
  userId: string;
}
