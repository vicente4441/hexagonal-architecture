import { InjectRepository } from '@nestjs/typeorm';
import { AccountLookupEntity } from '../database/read-models/account-lookup.entity';
import { Repository } from 'typeorm';
import { AccountLookupRepository } from '../../core/application/ports/account-lookup.repository';
import { IUserLookup } from '../../core/application/interfaces/user-lookup.interface';

export class AccountLookupAdapter extends AccountLookupRepository {
  constructor(
    @InjectRepository(AccountLookupEntity)
    private readonly userLookupRepository: Repository<AccountLookupEntity>,
  ) {
    super();
  }

  async findById(userId: string) {
    return await this.userLookupRepository.findOneBy({ id: userId });
  }

  async updateUsername(id: string, username: string): Promise<void> {
    await this.userLookupRepository.update(id, { username });
  }

  async save(user: IUserLookup): Promise<void> {
    await this.userLookupRepository.save(user);
  }
}
