import { DynamicModule, Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { UserRepository } from 'src/boudend-contexts/users/core/domain/ports/user-repository';
import { UserAdapter } from './adapters/user-adapter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './database/entities/user.entity';
import { UserController } from './api-http/controllers/user/user.controller';
import { FindUserUserUseCase } from 'src/boudend-contexts/users/core/application/use-cases/find-user.use-case';
import { RegisterUserUseCase } from 'src/boudend-contexts/users/core/application/use-cases/register-user.use-case';

@Module({})
export class InfraestructureModule {
  static register(): DynamicModule {
    return {
      module: InfraestructureModule,
      imports: [DatabaseModule, TypeOrmModule.forFeature([UserEntity])],
      controllers: [UserController],
      providers: [
        {
          provide: FindUserUserUseCase,
          useFactory(userRepository: UserRepository) {
            return new FindUserUserUseCase(userRepository);
          },
          inject: [UserRepository],
        },
        {
          provide: RegisterUserUseCase,
          useFactory: (userRepository: UserRepository) => {
            return new RegisterUserUseCase(userRepository);
          },
          inject: [UserRepository],
        },
        {
          provide: UserRepository,
          useClass: UserAdapter,
        },
      ],
      exports: [UserRepository],
    };
  }
}
