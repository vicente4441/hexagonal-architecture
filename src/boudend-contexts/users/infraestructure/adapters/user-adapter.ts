import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../database/entities/user.entity';
import { Repository } from 'typeorm';
import { User } from 'src/boudend-contexts/users/core/domain/entity/user';
import { NotFoundException } from '@nestjs/common';
import { UserRepository } from 'src/boudend-contexts/users/core/domain/ports/user-repository';
import { UserTypeOrmMapper } from '../api-http/mappers/user-typeorm.mapper';

export class UserAdapter implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async save(user: User) {
    const userProps = UserTypeOrmMapper.toPersistence(user);

    const userCreated = this.userRepository.create({
      id: userProps.id,
      username: userProps.username,
      email: userProps.email,
      password: userProps.password,
      createdAt: userProps.createdAt,
    });

    return await this.userRepository.save(userCreated);
  }

  async findById(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) throw new NotFoundException('Usuario no encontrado');

    return user;
  }
}
