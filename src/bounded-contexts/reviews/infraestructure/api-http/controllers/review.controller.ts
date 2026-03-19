import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateDto, UpdateDto } from './dtos/review.dto';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateReviewCommand } from 'src/bounded-contexts/reviews/core/application/commands/create-review/create-review.command';
import { AuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import type { TAuthUser } from 'src/bounded-contexts/shared/infraestructure/decorators/auth-user.decorator';
import { FindAllReviewsQuery } from 'src/bounded-contexts/reviews/core/application/queries/find-all/find-all-reviews.query';
import { FindResponseDto } from './dtos/review-response.dto';
import { CreateResponseDto } from 'src/bounded-contexts/shared/infraestructure/dtos/create-response.dto';
import { UpdateReviewCommand } from 'src/bounded-contexts/reviews/core/application/commands/update-review/update-review.command';
import { DeleteReviewCommand } from 'src/bounded-contexts/reviews/core/application/commands/delete-review/delete-review.command';

@Controller('reviews')
export class ReviewController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}
  @Get()
  @HttpCode(200)
  async findAll(@AuthUser() user: TAuthUser): Promise<FindResponseDto[]> {
    return await this.queryBus.execute(new FindAllReviewsQuery(user.id));
  }

  @Post()
  @HttpCode(201)
  async create(
    @AuthUser() user: TAuthUser,
    @Body() body: CreateDto,
  ): Promise<CreateResponseDto> {
    return await this.commandBus.execute(
      new CreateReviewCommand(
        body.receptorId,
        user.id,
        body.orderId,
        body.rating,
        body.comment,
      ),
    );
  }

  @Patch(':id')
  @HttpCode(204)
  async update(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
    @Body() body: UpdateDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateReviewCommand(id, user.id, body.comment),
    );
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(
    @AuthUser() user: TAuthUser,
    @Param('id') id: string,
  ): Promise<void> {
    return await this.commandBus.execute(new DeleteReviewCommand(id, user.id));
  }
}
