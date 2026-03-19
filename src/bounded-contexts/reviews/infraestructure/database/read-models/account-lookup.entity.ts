import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'review_account_lookup' })
export class AccountLookupEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  username: string;
}
