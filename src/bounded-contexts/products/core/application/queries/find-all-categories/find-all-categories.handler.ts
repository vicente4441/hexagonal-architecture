import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { FindAllCategoriesQuery } from './find-all-categories.query';
import { CategoryReadRepository } from '../../ports/category-read.repository';
import { CategoryResponseDto } from '../../dtos/category-response.dto';

@QueryHandler(FindAllCategoriesQuery)
export class FindAllCategoriesHandler implements IQueryHandler<FindAllCategoriesQuery> {
  constructor(private readonly categoryRepository: CategoryReadRepository) {}

  async execute() {
    const categories = await this.categoryRepository.findAll();

    return categories.map((c) => CategoryResponseDto.fromView(c));
  }
}
