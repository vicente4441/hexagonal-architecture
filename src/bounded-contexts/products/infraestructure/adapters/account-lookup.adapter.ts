import { InjectRepository } from '@nestjs/typeorm';
import { AccountLookupRepository } from '../../core/application/ports/account-lookup.repository';
import { AccountLookupEntity } from '../database/write-models/account-lookup.entity';
import { Repository } from 'typeorm';
import { IAccountLookup } from '../../core/application/interfaces/lookup/account-lookup.interface';

export class AccountLookupAdapter implements AccountLookupRepository {
  constructor(
    @InjectRepository(AccountLookupEntity)
    private readonly accountRepository: Repository<AccountLookupEntity>,
  ) {}

  async findById(id: string): Promise<IAccountLookup | null> {
    return await this.accountRepository.findOneBy({ id });
  }

  async updateUsername(id: string, username: string): Promise<void> {
    const account = await this.accountRepository.findOneBy({ id });
    if (account) {
      account.username = username;
      await this.accountRepository.save(account);
    }
  }

  async save(account: IAccountLookup): Promise<void> {
    const accountCreated = this.accountRepository.create(account);

    await this.accountRepository.save(accountCreated);
  }
}
