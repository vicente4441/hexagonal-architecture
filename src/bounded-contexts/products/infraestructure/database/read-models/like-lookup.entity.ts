import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'like_category_lookup' })
export class LikeLookupEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  userId: string;

  @Column('uuid')
  productId: string;
}
