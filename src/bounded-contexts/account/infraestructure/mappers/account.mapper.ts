import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Account } from '../../core/domain/account';
import { AccountEntity } from '../database/account.entity';
import { Email } from '../../core/domain/value-objects/email';
import { Username } from '../../core/domain/value-objects/username';
import { Birthdate } from '../../core/domain/value-objects/birthdate';
import { Gender } from '../../core/domain/value-objects/gender';
import { Role } from '../../core/domain/value-objects/role';
import { PasswordHash } from '../../core/domain/value-objects/passwordHash';

export class AccountMapper {
  static toDomain(account: AccountEntity) {
    return Account.reconstitute(
      Uuid.fromString(account.id),
      Email.fromString(account.email),
      Username.fromString(account.username),
      Birthdate.fromString(account.birthdate),
      Gender.fromString(account.gender),
      Role.fromString(account.role),
      PasswordHash.fromString(account.password),
      account.createdAt,
    );
  }
}
