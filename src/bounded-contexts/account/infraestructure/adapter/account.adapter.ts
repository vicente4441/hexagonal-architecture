import { InjectRepository } from '@nestjs/typeorm';
import { AccountRepository } from '../../core/domain/ports/account-repository';
import { AccountEntity } from '../database/account.entity';
import { Repository } from 'typeorm';
import { Account } from '../../core/domain/account';
import { AccountMapper } from '../mappers/account.mapper';

export class AccountAdapter implements AccountRepository {
  constructor(
    @InjectRepository(AccountEntity)
    private readonly accountRepository: Repository<AccountEntity>,
  ) {}

  async save(account: Account) {
    const accountProps = account.toPrimitives();

    const accountCreated = this.accountRepository.create(accountProps);

    console.log(await this.accountRepository.save(accountCreated));
  }

  async findById(id: string): Promise<Account | null> {
    const account = await this.accountRepository.findOneBy({ id });

    if (!account) return null;

    return AccountMapper.toDomain(account);
  }
}
