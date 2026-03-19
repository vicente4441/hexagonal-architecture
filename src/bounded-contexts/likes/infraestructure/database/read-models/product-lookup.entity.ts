import { Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'loke_product_lookup' })
export class ProductLookupEntity {
  @PrimaryColumn('uuid')
  id: string;
}
