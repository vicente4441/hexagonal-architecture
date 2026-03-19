import { IUserLookup } from '../interfaces/user-lookup.interface';

export abstract class AccountLookupRepository {
  abstract save(user: IUserLookup): Promise<void>;
  abstract findById(id: string): Promise<IUserLookup | null>;
  abstract updateUsername(id: string, username: string): Promise<void>;
}
