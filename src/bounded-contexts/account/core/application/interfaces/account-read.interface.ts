export class IAccountResponse {
  id: string;
  username: string;
  email: string;
  birthdate: Date;
  gender: string;
  role: string;
  createdAt: Date;
}

export class IAccountAuthResponse {
  id: string;
  username: string;
  email: string;
  birthdate: Date;
  gender: string;
  role: string;
  password: string;
  createdAt: Date;
}

export class IAccesTokenResponse {
  access_token: string;
}
