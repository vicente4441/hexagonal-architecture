import { IAccountLookup } from '../interfaces/lookup/account-lookup.interface';

export abstract class AccountLookupRepository {
  abstract findById(id: string): Promise<IAccountLookup | null>;
  abstract save(account: IAccountLookup): Promise<void>;
  abstract updateUsername(id: string, username: string): Promise<void>;
}
