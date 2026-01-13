import { UserRepository } from '../../domain/ports/user-repository';

export class FindUserUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  execute(command: string) {
    return this.userRepository.findById(command);
  }
}
