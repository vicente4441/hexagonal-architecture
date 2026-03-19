import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateCategoryCommand } from './update-category.command';
import { CategoryRepository } from '../../../domain/ports/category-repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { CategoryName } from '../../../domain/value-objects/category-name';

@CommandHandler(UpdateCategoryCommand)
export class UpdateCategoryHandler implements ICommandHandler<UpdateCategoryCommand> {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(command: UpdateCategoryCommand): Promise<any> {
    const category = await this.categoryRepository.findById(command.id);

    if (!category) throw new NotFoundException('Category');

    category.changeName(CategoryName.create(command.name));

    await this.categoryRepository.save(category);
  }
}
