import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CategoryResponseDto } from './dtos/category-response.dto';
import { CreateCategoryCommand } from 'src/bounded-contexts/products/core/application/commands/create-category/create-category.command';
import { CreateCategoryDto, UpdateDto } from './dtos/category.dto';
import { FindAllCategoriesQuery } from 'src/bounded-contexts/products/core/application/queries/find-all-categories/find-all-categories.query';
import { CreateResponseDto } from 'src/bounded-contexts/shared/infraestructure/dtos/create-response.dto';
import { Roles } from 'src/bounded-contexts/shared/infraestructure/decorators/roles.decorator';
import { RoleType } from 'src/bounded-contexts/shared/constants';
import { Public } from 'src/bounded-contexts/shared/infraestructure/decorators/public.decorator';
import { UpdateCategoryCommand } from 'src/bounded-contexts/products/core/application/commands/update-category/update-category.command';

@Controller('categories')
export class CategoryController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}
  @Get()
  @HttpCode(200)
  @Public()
  async findAll(): Promise<CategoryResponseDto> {
    return await this.queryBus.execute(new FindAllCategoriesQuery());
  }

  @Post()
  @HttpCode(201)
  @Roles(RoleType.ADMIN)
  async create(@Body() body: CreateCategoryDto): Promise<CreateResponseDto> {
    return await this.commandBus.execute(new CreateCategoryCommand(body.name));
  }

  @Patch(':id')
  @HttpCode(204)
  @Roles(RoleType.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() body: UpdateDto,
  ): Promise<void> {
    return await this.commandBus.execute(
      new UpdateCategoryCommand(id, body.name),
    );
  }
}
