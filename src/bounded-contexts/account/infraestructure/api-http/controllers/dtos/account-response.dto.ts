import { Expose } from 'class-transformer';

export class AccountResponseDto {
  @Expose()
  access_token: string;
}

export class GetMeResponseDto {
  @Expose()
  id: string;

  @Expose()
  username: string;

  @Expose()
  email: string;

  @Expose()
  birthdate: Date;

  @Expose()
  gender: string;

  @Expose()
  role: string;

  @Expose()
  createdAt: Date;
}
