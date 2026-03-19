import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreateReviewCommand } from './create-review.command';
import { Review } from '../../../domain/review';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { ReviewRepository } from '../../../domain/ports/review-repository';
import { Rating } from '../../../domain/value-objects/rating';
import { Comment } from '../../../domain/value-objects/comment';
import { OrderLookupRepository } from '../../ports/order-lookup-repository';
import { AccountLookupRepository } from '../../ports/account-lookup-repository';
import { ReviewCreatedToView } from '../../events/review-created-to-view.event';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { AlreadyExistsException } from 'src/bounded-contexts/shared/domain/exceptions/already-exists-exception';

@CommandHandler(CreateReviewCommand)
export class CreateReviewHandler implements ICommandHandler<CreateReviewCommand> {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly orderLookupRepository: OrderLookupRepository,
    private readonly userLookupRepository: AccountLookupRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateReviewCommand) {
    const [order, transmitter] = await Promise.all([
      this.orderLookupRepository.findById(command.orderId),
      this.userLookupRepository.findById(command.transmitterId),
    ]);

    if (!order) throw new NotFoundException('Order');

    if (!transmitter) throw new NotFoundException('Transmitter');

    const existingReview = await this.reviewRepository.existingReviewForProduct(
      command.orderId,
    );

    if (existingReview) throw new AlreadyExistsException('Review');

    const review = Review.create(
      Uuid.generate(),
      Uuid.fromString(command.transmitterId),
      Uuid.fromString(command.receptorId),
      Uuid.fromString(command.orderId),
      Rating.create(command.rating),
      Comment.create(command.comment),
      new Date(),
    );

    await this.reviewRepository.save(review);

    const reviewProps = review.toPrimitives();

    const events = review.pullDomainEvents();

    await this.eventBus.publishAll(events);

    await this.eventBus.publish(
      new ReviewCreatedToView(reviewProps.id, {
        receptorId: reviewProps.receptorId,
        transmitterId: reviewProps.transmitterId,
        transmitterUsername: transmitter.username,
        comment: reviewProps.comment,
        rating: reviewProps.rating,
        orderStatus: order.status,
        createdAt: reviewProps.createdAt,
      }),
    );

    return { id: reviewProps.id };
  }
}
