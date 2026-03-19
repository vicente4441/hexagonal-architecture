import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'product_view' })
export class ProductViewEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'varchar' })
  username: string;

  @Column({ type: 'uuid' })
  categoryId: string;

  @Column({ type: 'varchar' })
  categoryName: string;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'varchar' })
  listingType: string;

  @Column({ type: 'varchar' })
  status: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
