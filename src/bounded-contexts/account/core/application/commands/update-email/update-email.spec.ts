import { UpdateEmailHandler } from './update-email.handler';
import { UpdateEmailCommand } from './update-email.command';
import { AccountRepository } from '../../../domain/ports/account-repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { GenderType, RoleType } from 'src/bounded-contexts/shared/constants';
import { Account } from '../../../domain/account';
import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Email } from '../../../domain/value-objects/email';
import { Username } from '../../../domain/value-objects/username';
import { Birthdate } from '../../../domain/value-objects/birthdate';
import { Gender } from '../../../domain/value-objects/gender';
import { Role } from '../../../domain/value-objects/role';
import { PasswordHash } from '../../../domain/value-objects/passwordHash';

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

const mockCommand = new UpdateEmailCommand(
  mockAccount.toPrimitives().id,
  'new@test.com',
);

describe('UpdateEmailHandler', () => {
  let handler: UpdateEmailHandler;
  let accountRepository: jest.Mocked<AccountRepository>;

  beforeEach(() => {
    accountRepository = {
      save: jest.fn(),
      findById: jest.fn(),
    } as unknown as jest.Mocked<AccountRepository>;

    handler = new UpdateEmailHandler(accountRepository);
  });

  describe('execute', () => {
    it('should update email successfully', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      expect(accountRepository.save).toHaveBeenCalledTimes(1);
    });

    it('should throw NotFoundException when account does not exist', async () => {
      accountRepository.findById.mockResolvedValue(null);

      await expect(handler.execute(mockCommand)).rejects.toThrow(
        NotFoundException,
      );

      expect(accountRepository.save).not.toHaveBeenCalled();
    });

    it('should find account by correct id', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      expect(accountRepository.findById).toHaveBeenCalledWith(mockCommand.id);
    });

    it('should update account with new email', async () => {
      accountRepository.findById.mockResolvedValue(mockAccount);

      await handler.execute(mockCommand);

      const primitives = mockAccount.toPrimitives();
      expect(primitives.email).toBe(mockCommand.email);
    });
  });
});
