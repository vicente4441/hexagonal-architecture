import { Body, Controller, Delete, HttpCode, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateLikeCommand } from 'src/bounded-contexts/likes/core/application/commands/create-like/create-like.command';
import { CreateDto, DeleteDto } from './dtos/like.dto';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { DeleteLikeCommand } from 'src/bounded-contexts/likes/core/application/commands/delete-like/delete-like.command';
import { CreateResponseDto } from 'src/bounded-contexts/shared/infraestructure/dtos/create-response.dto';

@Controller('likes')
export class LikeController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @HttpCode(201)
  async create(
    @AuthUser() user: TAuthUser,
    @Body() body: CreateDto,
  ): Promise<CreateResponseDto> {
    return await this.commandBus.execute(
      new CreateLikeCommand(user.id, body.productId),
    );
  }

  @Delete()
  @HttpCode(204)
  async remove(
    @AuthUser() user: TAuthUser,
    @Body() body: DeleteDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new DeleteLikeCommand(user.id, body.productId),
    );
  }
}
