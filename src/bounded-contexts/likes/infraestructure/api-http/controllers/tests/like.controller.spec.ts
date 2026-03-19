import { Test, TestingModule } from '@nestjs/testing';
import { LikeController } from '../like.controller';
import { CqrsModule } from '@nestjs/cqrs';

describe('LikeController', () => {
  let controller: LikeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [CqrsModule],
      controllers: [LikeController],
    }).compile();

    controller = module.get<LikeController>(LikeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
