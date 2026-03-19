export interface IResponseAccountLookup {
  id: string;
  username: string;
}

export abstract class AccountLookupRepository {
  abstract findById(userId: string): Promise<IResponseAccountLookup | null>;
  abstract save(account: IResponseAccountLookup): Promise<void>;
  abstract updateUsername(id: string, username: string): Promise<void>;
}
