import { AggregateRoot } from 'src/bounded-contexts/shared/domain/aggregate-root';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { CategoryName } from '../value-objects/category-name';
import { CategoryUpdated } from '../events/category/category-updated';

export class Category extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private name: CategoryName,
    private readonly createdAt: Date,
  ) {
    super();
  }

  static create(id: Uuid, name: CategoryName, createdAt: Date) {
    return new Category(id, name, createdAt);
  }

  static reconstitute(id: Uuid, name: CategoryName, createdAt: Date) {
    return new Category(id, name, createdAt);
  }

  changeName(name: CategoryName) {
    this.name = name;
    this.addDomainEvent(
      new CategoryUpdated(this.id.toString(), this.name.toString()),
    );
  }

  toPrimitives() {
    return {
      id: this.id.toString(),
      name: this.name.toString(),
      createdAt: this.createdAt,
    };
  }
}
