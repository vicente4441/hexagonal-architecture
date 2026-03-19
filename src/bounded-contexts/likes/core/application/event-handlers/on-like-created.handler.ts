import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { LikeCreated } from '../../domain/events/like-created';

@EventsHandler(LikeCreated)
export class OnLikeCreatedHandler implements IEventHandler {
  handle(event: LikeCreated) {
    Logger.log(`Se ha creado un like desde el usuario ${event.aggregateId}`);
  }
}
