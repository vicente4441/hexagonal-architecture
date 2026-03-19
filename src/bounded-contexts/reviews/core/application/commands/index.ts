import { CreateReviewHandler } from './create-review/create-review.handler';
import { DeleteReviewHandler } from './delete-review/delete-review.handler';
import { UpdateReviewHandler } from './update-review/update-review.handler';

export const CommandHandlers = [
  CreateReviewHandler,
  DeleteReviewHandler,
  UpdateReviewHandler,
];
