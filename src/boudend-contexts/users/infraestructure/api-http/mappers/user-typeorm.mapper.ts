import { UserUuid } from 'src/boudend-contexts/users/core/domain/value-objects/uuid.vo';
import { UserEntity } from '../../database/entities/user.entity';
import { UserEmail } from 'src/boudend-contexts/users/core/domain/value-objects/email.vo';
import { User } from 'src/boudend-contexts/users/core/domain/entity/user';
import { DeepPartial } from 'typeorm';

export class UserTypeOrmMapper {
  static toDomain(userEntity: UserEntity): User {
    const userDomain = User.reconstitute(
      UserUuid.fromString(userEntity.id),
      userEntity.username,
      UserEmail.fromString(userEntity.email),
      userEntity.password,
      userEntity.createdAt,
    );

    return userDomain;
  }

  static toPersistence(userDomain: User): DeepPartial<UserEntity> {
    const userProps = userDomain.toPrimitive();

    const userEntity = {
      ...userProps,
      id: userProps.id.toString(),
      email: userProps.email.toString(),
    };

    return userEntity;
  }
}
