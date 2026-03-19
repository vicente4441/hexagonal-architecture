import {
  IAccountAuthResponse,
  IAccountResponse,
} from '../interfaces/account-read.interface';

export abstract class AccountReadRepository {
  abstract getMe(userId: string): Promise<IAccountResponse | null>;
  abstract getMeToLogin(email: string): Promise<IAccountAuthResponse | null>;
  abstract existsByEmail(id: string): Promise<boolean>;
}
