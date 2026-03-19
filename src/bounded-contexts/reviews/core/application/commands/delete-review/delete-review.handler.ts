import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { DeleteReviewCommand } from './delete-review.command';
import { ReviewRepository } from '../../../domain/ports/review-repository';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';

@CommandHandler(DeleteReviewCommand)
export class DeleteReviewHandler implements ICommandHandler<DeleteReviewCommand> {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: DeleteReviewCommand): Promise<any> {
    const review = await this.reviewRepository.findByIdWithUserId(
      command.id,
      command.userId,
    );

    if (!review) return;

    await this.reviewRepository.delete(command.id, command.userId);

    review.remove(Uuid.fromString(command.userId));

    const events = review.pullDomainEvents();

    await this.eventBus.publishAll(events);
  }
}
