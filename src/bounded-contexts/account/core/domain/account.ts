import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Email } from './value-objects/email';
import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { PasswordHash } from './value-objects/passwordHash';
import { Role } from './value-objects/role';
import { Username } from './value-objects/username';
import { Gender } from './value-objects/gender';
import { Birthdate } from './value-objects/birthdate';
import { AccountCreated } from './events/account-created';

export class Account extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private email: Email,
    private password: PasswordHash,
    private username: Username,
    private readonly birthdate: Birthdate,
    private gender: Gender,
    private readonly role: Role,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(
    id: Uuid,
    email: Email,
    username: Username,
    birthdate: Birthdate,
    gender: Gender,
    role: Role,
    password: PasswordHash,
    createdAt: Date,
  ) {
    const account = new Account(
      id,
      email,
      password,
      username,
      birthdate,
      gender,
      role,
      createdAt,
    );

    account.addDomainEvent(
      new AccountCreated(id.toString(), username.toString(), role.toString()),
    );

    return account;
  }

  changeEmail(email: Email) {
    this.email = email;
  }

  changePassword(password: PasswordHash) {
    this.password = password;
  }

  changeDetails(username: Username, gender: Gender) {
    this.username = username;
    this.gender = gender;
  }

  static reconstitute(
    id: Uuid,
    email: Email,
    username: Username,
    birthdate: Birthdate,
    gender: Gender,
    role: Role,
    password: PasswordHash,
    createdAt: Date,
  ) {
    return new Account(
      id,
      email,
      password,
      username,
      birthdate,
      gender,
      role,
      createdAt,
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      email: this.email.toString(),
      username: this.username.toString(),
      birthdate: this.birthdate.toPrimitive(),
      gender: this.gender.toString(),
      role: this.role.toString(),
      password: this.password.toString(),
      createdAt: this.createdAt,
    };
  }
}
