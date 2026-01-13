import { User } from 'src/boudend-contexts/users/core/domain/entity/user';

export class UserResponseMapper {
  static registerResponse(user: User) {
    const userProps = user.toPrimitive();

    return {
      id: userProps.id.toString(),
      username: userProps.username,
      email: userProps.email.toString(),
      createdAt: userProps.createdAt,
    };
  }
}
