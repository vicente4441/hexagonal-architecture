import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AccountReadRepository } from '../../ports/account-read.repository';
import { GetMeQuery } from './get-me.query';
import { AccountResponseDto } from '../../dtos/account-response.dto';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@QueryHandler(GetMeQuery)
export class GetMeHandler implements IQueryHandler<GetMeQuery> {
  constructor(private readonly accountRepository: AccountReadRepository) {}

  async execute(query: GetMeQuery): Promise<AccountResponseDto> {
    const account = await this.accountRepository.getMe(query.id);

    if (!account) throw new NotFoundException('Account');

    return AccountResponseDto.fromView(account);
  }
}
