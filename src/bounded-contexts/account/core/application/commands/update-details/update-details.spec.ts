import { UpdateDetailsHandler } from './update-details.handler';
import { UpdateDetailsCommand } from './update-details.command';
import { AccountRepository } from '../../../domain/ports/account-repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { GenderType } from 'src/bounded-contexts/shared/constants';
import { EventBus } from '@nestjs/cqrs';
import { Account } from '../../../domain/account';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Email } from '../../../domain/value-objects/email';
import { Username } from '../../../domain/value-objects/username';
import { Birthdate } from '../../../domain/value-objects/birthdate';
import { Gender } from '../../../domain/value-objects/gender';
import { Role } from '../../../domain/value-objects/role';
import { PasswordHash } from '../../../domain/value-objects/passwordHash';
import { RoleType } from 'src/bounded-contexts/shared/constants';
import { AccountUpdatedIntegration } from 'src/bounded-contexts/shared/domain/events/account/account-updated-integration';

const validHash =
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

const mockAccount = Account.reconstitute(
  Uuid.generate(),
  Email.create('test@test.com'),
  Username.create('john_doe'),
  Birthdate.create(new Date('1990-01-01')),
  Gender.create(GenderType.MALE),
  Role.create(RoleType.USER),
  PasswordHash.create(validHash),
  new Date(),
);

const mockCommand = new UpdateDetailsCommand(
  mockAccount.toPrimitives().id,
  'new_username',
  GenderType.FEMALE,
);

describe('UpdateDetailsHandler', () => {
  let handler: UpdateDetailsHandler;
  let accountRepository: jest.Mocked<AccountRepository>;
  let eventBus: jest.Mocked<EventBus>;

  beforeEach(() => {
    accountRepository = {
      save: jest.fn(),
      findById: jest.fn(),
    } as unknown as jest.Mocked<AccountRepository>;

    eventBus = {
      publish: jest.fn(),
      publishAll: jest.fn(),
    } as unknown as jest.Mocked<EventBus>;

    handler = new UpdateDetailsHandler(accountRepository, eventBus);
  });

  describe('execute', () => {
    it('should update account details successfully', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      expect(accountRepository.save).toHaveBeenCalledTimes(1);
      expect(eventBus.publish).toHaveBeenCalledTimes(1);
    });

    it('should throw NotFoundException when account does not exist', async () => {
      accountRepository.findById.mockResolvedValue(null);

      await expect(handler.execute(mockCommand)).rejects.toThrow(
        NotFoundException,
      );

      expect(accountRepository.save).not.toHaveBeenCalled();
      expect(eventBus.publish).not.toHaveBeenCalled();
    });

    it('should publish AccountUpdatedIntegration event with correct data', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      expect(eventBus.publish).toHaveBeenCalledWith(
        expect.any(AccountUpdatedIntegration),
      );
    });

    it('should find account by correct id', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      expect(accountRepository.findById).toHaveBeenCalledWith(mockCommand.id);
    });

    it('should update account with new username and gender', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      const primitives = mockAccount.toPrimitives();
      expect(primitives.username).toBe(mockCommand.username);
      expect(primitives.gender).toBe(mockCommand.gender);
    });
  });
});
