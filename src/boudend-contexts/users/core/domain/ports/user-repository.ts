import { User } from '../entity/user';

export interface UserResponse {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
}

export abstract class UserRepository {
  abstract save(user: User): Promise<UserResponse>;
  abstract findById(id: string): Promise<UserResponse>;
}
