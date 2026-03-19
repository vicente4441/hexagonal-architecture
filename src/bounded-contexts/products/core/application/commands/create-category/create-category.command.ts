import { Command } from '@nestjs/cqrs';

export class CreateCategoryCommand extends Command<{ id: string }> {
  constructor(readonly name: string) {
    super();
  }
}
