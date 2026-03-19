import { Column, DeleteDateColumn, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'review_views' })
export class ReviewViewEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  transmitterUsername: string;

  @Column({ type: 'varchar' })
  receptorId: string;

  @Column('uuid')
  transmitterId: string;

  @Column({ type: 'int' })
  rating: number;

  @Column({ type: 'varchar' })
  comment: string;

  @Column({ type: 'varchar' })
  orderStatus: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt?: Date;
}
