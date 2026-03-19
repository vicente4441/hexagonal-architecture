import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { UpdateReviewCommand } from './update-review.command';
import { ReviewRepository } from '../../../domain/ports/review-repository';
import { Comment } from '../../../domain/value-objects/comment';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';

@CommandHandler(UpdateReviewCommand)
export class UpdateReviewHandler implements ICommandHandler<UpdateReviewCommand> {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateReviewCommand): Promise<any> {
    const comment = await this.reviewRepository.findByIdWithUserId(
      command.id,
      command.userId,
    );

    if (!comment) {
      throw new NotFoundException('Review');
    }

    comment.changeComment(Comment.fromString(command.comment));

    await this.reviewRepository.save(comment);

    const events = comment.pullDomainEvents();

    await this.eventBus.publishAll(events);
  }
}
