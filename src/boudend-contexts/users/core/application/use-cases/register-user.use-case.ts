import { User } from '../../domain/entity/user';
import { UserRepository } from '../../domain/ports/user-repository';
import { UserEmail } from '../../domain/value-objects/email.vo';
import { RegisterUserCommand } from '../commands/register-user.command';
import * as bcrypt from 'bcrypt';

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: RegisterUserCommand) {
    const email = UserEmail.fromString(command.email);

    const passwordHashed = await bcrypt.hash(command.password, 10);

    const user = User.create(command.username, email, passwordHashed);

    return this.userRepository.save(user);
  }
}
