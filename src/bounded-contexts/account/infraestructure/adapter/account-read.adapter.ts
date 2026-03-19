import { InjectRepository } from '@nestjs/typeorm';
import { AccountReadRepository } from '../../core/application/ports/account-read.repository';
import { AccountEntity } from '../database/account.entity';
import { Repository } from 'typeorm';
import {
  IAccountResponse,
  IAccountAuthResponse,
} from '../../core/application/interfaces/account-read.interface';

export class AccountReadAdapter implements AccountReadRepository {
  constructor(
    @InjectRepository(AccountEntity)
    private readonly accountRepository: Repository<AccountEntity>,
  ) {}

  async getMe(id: string): Promise<IAccountResponse | null> {
    return await this.accountRepository.findOneBy({ id });
  }

  async getMeToLogin(email: string): Promise<IAccountAuthResponse | null> {
    return await this.accountRepository.findOneBy({ email });
  }

  async existsByEmail(email: string): Promise<boolean> {
    return await this.accountRepository.existsBy({ email });
  }
}
