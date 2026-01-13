import { UserEmail } from '../value-objects/email.vo';
import { UserUuid } from '../value-objects/uuid.vo';

export class User {
  private constructor(
    private readonly id: UserUuid,
    private readonly username: string,
    private readonly email: UserEmail,
    private readonly password: string,
    private readonly createdAt: Date,
  ) {}

  static create(username: string, email: UserEmail, password: string) {
    const user = new User(
      UserUuid.generate(),
      username,
      email,
      password,
      new Date(),
    );

    return user;
  }

  static reconstitute(
    id: UserUuid,
    username: string,
    email: UserEmail,
    password: string,
    createdAt: Date,
  ) {
    const user = new User(id, username, email, password, createdAt);

    return user;
  }

  public toPrimitive() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      password: this.password,
      createdAt: this.createdAt,
    };
  }
}
