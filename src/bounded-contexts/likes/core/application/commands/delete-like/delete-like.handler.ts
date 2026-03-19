import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { DeleteLikeCommand } from './delete-like.command';
import { LikeRepository } from '../../../domain/ports/like-repository';
import { LikeDeletedIntegration } from 'src/bounded-contexts/shared/domain/events/like/like-deleted-integration';

@CommandHandler(DeleteLikeCommand)
export class DeleteLikeHandler implements ICommandHandler<DeleteLikeCommand> {
  constructor(
    private readonly likeRepository: LikeRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: DeleteLikeCommand): Promise<any> {
    const like = await this.likeRepository.findByUserAndProduct(
      command.userId,
      command.productId,
    );

    const likeProps = like.toPrimitives();

    await this.likeRepository.delete(likeProps.id);

    await this.eventBus.publish(new LikeDeletedIntegration(likeProps.id));
  }
}
