import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('orders')
export class OrderEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  status: string;

  @Column({ type: 'varchar' })
  productId: string;

  @Column({ type: 'varchar' })
  receptorId: string;

  @Column({ type: 'varchar' })
  transmitterId: string;

  @Column()
  createdAt: Date;
}
