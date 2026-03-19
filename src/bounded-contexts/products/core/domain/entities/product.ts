import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { Name } from '../value-objects/name';
import { Price } from '../value-objects/price';
import { ListingType } from '../value-objects/listing-type';
import { Status } from '../value-objects/status';
import { ProductCreated } from '../events/product/product-created';
import { ProductStatusUpdated } from '../events/product/product-status-updated';

export class Product extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private readonly userId: Uuid,
    private categoryId: Uuid,
    private name: Name,
    private price: Price,
    private readonly listingType: ListingType,
    private status: Status,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(
    id: Uuid,
    userId: Uuid,
    categoryId: Uuid,
    name: Name,
    price: Price,
    listingType: ListingType,
    status: Status,
    createdAt: Date,
  ): Product {
    const product = new Product(
      id,
      userId,
      categoryId,
      name,
      price,
      listingType,
      status,
      createdAt,
    );

    const metadata = {
      userId: userId.toString(),
      categoryId: categoryId.toString(),
      name: name.toString(),
      price: price.toPrimitive(),
      listingType: listingType.toString(),
      status: status.toString(),
      createdAt: createdAt,
    };

    product.addDomainEvent(new ProductCreated(id.toString(), metadata));

    return product;
  }

  changeDetails(categoryId: Uuid, name: Name, price: Price) {
    this.categoryId = categoryId;
    this.name = name;
    this.price = price;
  }

  changeStatus(userId: Uuid, status: Status) {
    this.status = status;
    this.addDomainEvent(
      new ProductStatusUpdated(
        this.id.toString(),
        userId.toString(),
        status.toString(),
      ),
    );
  }

  static reconstitute(
    id: Uuid,
    userId: Uuid,
    categoryId: Uuid,
    name: Name,
    price: Price,
    listingType: ListingType,
    status: Status,
    createdAt: Date,
  ) {
    return new Product(
      id,
      userId,
      categoryId,
      name,
      price,
      listingType,
      status,
      createdAt,
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      userId: this.userId.toString(),
      categoryId: this.categoryId.toString(),
      name: this.name.toString(),
      price: this.price.toPrimitive(),
      listingType: this.listingType.toString(),
      status: this.status.toString(),
      createdAt: this.createdAt,
    };
  }
}
