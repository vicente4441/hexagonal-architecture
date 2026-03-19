import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { ProductRepository } from '../../../domain/ports/product-repository';
import { CreateProductCommand } from './create-product.command';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { Name } from '../../../domain/value-objects/name';
import { Price } from '../../../domain/value-objects/price';
import { Product } from '../../../domain/entities/product';
import { CategoryReadRepository } from '../../ports/category-read.repository';
import { ProductCreatedToView } from '../../events/product-created-to-view.event';
import { ListingType } from '../../../domain/value-objects/listing-type';
import { ProductStatus } from 'src/bounded-contexts/shared/constants';
import { Status } from '../../../domain/value-objects/status';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { AccountLookupRepository } from '../../ports/account-lookup.repository';
import { ProductCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/product/product-created-integration';

@CommandHandler(CreateProductCommand)
export class CreateProductHandler implements ICommandHandler<CreateProductCommand> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryReadRepository: CategoryReadRepository,
    private readonly accountRepository: AccountLookupRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateProductCommand) {
    const [account, category] = await Promise.all([
      this.accountRepository.findById(command.userId),
      this.categoryReadRepository.findById(command.categoryId),
    ]);

    if (!account) throw new NotFoundException('Account');

    if (!category) throw new NotFoundException('Category');

    const product = Product.create(
      Uuid.generate(),
      Uuid.fromString(command.userId),
      Uuid.fromString(command.categoryId),
      Name.create(command.name),
      Price.create(command.price),
      ListingType.create(command.listingType),
      Status.create(ProductStatus.ACTIVE),
      new Date(),
    );

    await this.productRepository.save(product);

    const events = product.pullDomainEvents();

    await this.eventBus.publishAll(events);

    const productProps = product.toPrimitives();

    const metadata = {
      ...productProps,
    };

    await this.eventBus.publish(
      new ProductCreatedIntegration(productProps.id, metadata),
    );

    await this.eventBus.publish(
      new ProductCreatedToView(productProps.id, {
        userId: productProps.userId,
        username: account.username,
        categoryId: category.id,
        categoryName: category.name,
        name: productProps.name,
        price: productProps.price,
        listingType: productProps.listingType,
        status: productProps.status,
        createdAt: productProps.createdAt,
      }),
    );

    return { id: productProps.id };
  }
}
