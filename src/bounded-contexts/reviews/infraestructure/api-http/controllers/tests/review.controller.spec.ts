import { Test, TestingModule } from '@nestjs/testing';
import { ReviewController } from '../review.controller';
import { CqrsModule } from '@nestjs/cqrs';

describe('ReviewController', () => {
  let controller: ReviewController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [CqrsModule],
      controllers: [ReviewController],
    }).compile();

    controller = module.get<ReviewController>(ReviewController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
