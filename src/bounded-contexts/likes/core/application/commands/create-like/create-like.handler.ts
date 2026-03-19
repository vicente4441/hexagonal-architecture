import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { CreateLikeCommand } from './create-like.command';
import { LikeRepository } from '../../../domain/ports/like-repository';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { Like } from '../../../domain/like';
import { ProductLookupRepository } from '../../ports/product-lookup.repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { AlreadyExistsException } from 'src/bounded-contexts/shared/domain/exceptions/already-exists-exception';
import { LikeCreatedIntegration } from 'src/bounded-contexts/shared/domain/events/like/like-created-integration';

@CommandHandler(CreateLikeCommand)
export class CreateLikeHandler implements ICommandHandler<CreateLikeCommand> {
  constructor(
    private readonly likeRepository: LikeRepository,
    private readonly productLookupRepository: ProductLookupRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateLikeCommand) {
    const { productId, userId } = command;

    const product = await this.productLookupRepository.findById(productId);

    if (!product) throw new NotFoundException('Product');

    const existingLike = await this.likeRepository.exists(userId, productId);

    if (existingLike) throw new AlreadyExistsException('Like');

    const like = Like.create(
      Uuid.generate(),
      Uuid.fromString(userId),
      Uuid.fromString(productId),
      new Date(),
    );

    await this.likeRepository.save(like);

    const events = like.pullDomainEvents();

    await this.eventBus.publishAll(events);

    const likeProps = like.toPrimitives();

    await this.eventBus.publish(
      new LikeCreatedIntegration(
        likeProps.id,
        likeProps.userId,
        likeProps.productId,
      ),
    );

    return { id: likeProps.id };
  }
}
