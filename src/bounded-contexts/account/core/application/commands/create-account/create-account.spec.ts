import { CreateAccountHandler } from './create-account.handler';
import { CreateAccountCommand } from './create-account.command';
import { AccountRepository } from 'src/bounded-contexts/account/core/domain/ports/account-repository';
import { AccountReadRepository } from '../../ports/account-read.repository';
import { AlreadyExistsException } from 'src/bounded-contexts/shared/domain/exceptions/already-exists-exception';
import { GenderType, RoleType } from 'src/bounded-contexts/shared/constants';
import { EventBus } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';

const mockCommand = new CreateAccountCommand(
  'john_doe',
  'test@test.com',
  new Date('1990-01-01'),
  GenderType.MALE,
  RoleType.USER,
  'Test123!',
);

describe('CreateAccountHandler', () => {
  let handler: CreateAccountHandler;
  let accountRepository: jest.Mocked<AccountRepository>;
  let accountReadRepository: jest.Mocked<AccountReadRepository>;
  let eventBus: jest.Mocked<EventBus>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(() => {
    accountRepository = {
      save: jest.fn(),
      findById: jest.fn(),
    } as unknown as jest.Mocked<AccountRepository>;

    accountReadRepository = {
      existsByEmail: jest.fn(),
      getMe: jest.fn(),
      getMeToLogin: jest.fn(),
    } as unknown as jest.Mocked<AccountReadRepository>;

    eventBus = {
      publish: jest.fn(),
      publishAll: jest.fn(),
    } as unknown as jest.Mocked<EventBus>;

    jwtService = {
      sign: jest.fn().mockReturnValue('mocked_token'),
    } as unknown as jest.Mocked<JwtService>;

    handler = new CreateAccountHandler(
      accountRepository,
      accountReadRepository,
      eventBus,
      jwtService,
    );
  });

  describe('execute', () => {
    it('should create account and return access token', async () => {
      accountReadRepository.existsByEmail.mockResolvedValue(false);

      const result = await handler.execute(mockCommand);

      expect(result).toEqual({ access_token: 'mocked_token' });
      expect(accountRepository.save).toHaveBeenCalledTimes(1);
      expect(eventBus.publishAll).toHaveBeenCalledTimes(1);
      expect(eventBus.publish).toHaveBeenCalledTimes(1);
      expect(jwtService.sign).toHaveBeenCalledTimes(1);
    });

    it('should throw AlreadyExistsException when email already exists', async () => {
      accountReadRepository.existsByEmail.mockResolvedValue(true);

      await expect(handler.execute(mockCommand)).rejects.toThrow(
        AlreadyExistsException,
      );

      expect(accountRepository.save).not.toHaveBeenCalled();
    });

    it('should not publish events when email already exists', async () => {
      accountReadRepository.existsByEmail.mockResolvedValue(true);

      await expect(handler.execute(mockCommand)).rejects.toThrow(
        AlreadyExistsException,
      );

      expect(eventBus.publish).not.toHaveBeenCalled();
      expect(eventBus.publishAll).not.toHaveBeenCalled();
    });

    it('should sign jwt with correct payload', async () => {
      accountReadRepository.existsByEmail.mockResolvedValue(false);

      await handler.execute(mockCommand);

      expect(jwtService.sign).toHaveBeenCalledWith(
        expect.objectContaining({
          username: mockCommand.username,
          role: mockCommand.role,
        }),
      );
    });

    it('should check email existence before saving', async () => {
      accountReadRepository.existsByEmail.mockResolvedValue(false);

      await handler.execute(mockCommand);

      expect(accountReadRepository.existsByEmail).toHaveBeenCalledWith(
        mockCommand.email,
      );
    });
  });
});
