import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreateCategoryCommand } from './create-category.command';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { CategoryRepository } from '../../../domain/ports/category-repository';
import { Category } from '../../../domain/entities/category';
import { CategoryName } from '../../../domain/value-objects/category-name';

@CommandHandler(CreateCategoryCommand)
export class CreateCategoryHandler implements ICommandHandler<CreateCategoryCommand> {
  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateCategoryCommand): Promise<any> {
    const category = Category.create(
      Uuid.generate(),
      CategoryName.create(command.name),
      new Date(),
    );

    await this.categoryRepository.save(category);

    const events = category.pullDomainEvents();

    await this.eventBus.publishAll(events);

    const categoryProps = category.toPrimitives();

    return { id: categoryProps.id };
  }
}
