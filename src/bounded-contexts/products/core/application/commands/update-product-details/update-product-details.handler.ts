import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { UpdateProductDetailsCommand } from './update-product-details.command';
import { ProductRepository } from '../../../domain/ports/product-repository';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Name } from '../../../domain/value-objects/name';
import { Price } from '../../../domain/value-objects/price';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { CategoryRepository } from '../../../domain/ports/category-repository';
import { ProductDetailsUpdated } from '../../../domain/events/product/product-details-updated';

@CommandHandler(UpdateProductDetailsCommand)
export class UpdateProductDetailsHandler implements ICommandHandler<UpdateProductDetailsCommand> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryRepository: CategoryRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateProductDetailsCommand): Promise<any> {
    const [product, category] = await Promise.all([
      this.productRepository.findByIdAndUserId(command.id, command.userId),
      this.categoryRepository.findById(command.categoryId),
    ]);

    if (!product) throw new NotFoundException('Product');

    if (!category) throw new NotFoundException('Category');

    const categoryId = Uuid.fromString(command.categoryId);
    const name = Name.create(command.name);
    const price = Price.create(command.price);

    product.changeDetails(categoryId, name, price);

    const categoryProps = category.toPrimitives();

    const metadata = {
      actorId: command.userId,
      categoryId: categoryId.toString(),
      categoryName: categoryProps.name,
      price: price.toPrimitive(),
      name: name.toString(),
    };

    await this.productRepository.save(product);

    await this.eventBus.publish(
      new ProductDetailsUpdated(command.id, metadata),
    );
  }
}
