import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class AccountEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'varchar' })
  role: string;

  @Column({ type: 'varchar' })
  password: string;

  @Column({ type: 'varchar' })
  username: string;

  @Column({ type: 'timestamp' })
  birthdate: Date;

  @Column({ type: 'varchar' })
  gender: string;

  @Column({ type: 'timestamp' })
  createdAt: Date;
}
