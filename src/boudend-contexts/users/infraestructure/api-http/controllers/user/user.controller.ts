import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FindUserUserUseCase } from 'src/boudend-contexts/users/core/application/use-cases/find-user.use-case';
import { RegisterUserUseCase } from 'src/boudend-contexts/users/core/application/use-cases/register-user.use-case';
import { RegisterDto } from './dtos/user.dto';
import { plainToClass } from 'class-transformer';
import { UserResponseDto } from './dtos/user-response.dto';

@Controller('user')
export class UserController {
  constructor(
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly findUserUseCase: FindUserUserUseCase,
  ) {}

  @Post('register')
  async register(@Body() body: RegisterDto): Promise<UserResponseDto> {
    const user = await this.registerUserUseCase.execute(body);

    return plainToClass(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  @Get(':id')
  async findUser(@Param('id') id: string): Promise<UserResponseDto> {
    const user = await this.findUserUseCase.execute(id);

    return plainToClass(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }
}
