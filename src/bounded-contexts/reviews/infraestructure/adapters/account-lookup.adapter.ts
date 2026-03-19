import { InjectRepository } from '@nestjs/typeorm';
import {
  IResponseAccountLookup,
  AccountLookupRepository,
} from '../../core/application/ports/account-lookup-repository';
import { Repository } from 'typeorm';
import { AccountLookupEntity } from '../database/read-models/account-lookup.entity';

export class ReviewAccountLookupAdapter extends AccountLookupRepository {
  constructor(
    @InjectRepository(AccountLookupEntity)
    private readonly accountLookupRepository: Repository<AccountLookupEntity>,
  ) {
    super();
  }

  async findById(userId: string): Promise<IResponseAccountLookup | null> {
    return await this.accountLookupRepository.findOneBy({ id: userId });
  }

  async save(account: IResponseAccountLookup): Promise<void> {
    const accountCreated = this.accountLookupRepository.create(account);

    await this.accountLookupRepository.save(accountCreated);
  }

  async updateUsername(id: string, username: string): Promise<void> {
    await this.accountLookupRepository.update(id, { username });
  }
}
