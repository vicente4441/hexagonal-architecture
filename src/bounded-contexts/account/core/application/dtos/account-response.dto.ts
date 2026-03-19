import { IAccountResponse } from '../interfaces/account-read.interface';

export class AccountResponseDto {
  constructor(
    readonly id: string,
    readonly username: string,
    readonly email: string,
    readonly birthdate: Date,
    readonly gender: string,
    readonly role: string,
    readonly createdAt: Date,
  ) {}

  static fromView(account: IAccountResponse) {
    return new AccountResponseDto(
      account.id,
      account.username,
      account.email,
      account.birthdate,
      account.gender,
      account.role,
      account.createdAt,
    );
  }
}
