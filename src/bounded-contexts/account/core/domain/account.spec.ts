import { Uuid } from 'src/bounded-contexts/shared/domain/value-objects/uuid';
import { Account } from './account';
import { Email } from './value-objects/email';
import { Username } from './value-objects/username';
import { Birthdate } from './value-objects/birthdate';
import { Gender } from './value-objects/gender';
import { Role } from './value-objects/role';
import { PasswordHash } from './value-objects/passwordHash';
import { AccountCreated } from './events/account-created';
import { GenderType, RoleType } from 'src/bounded-contexts/shared/constants';

const makeAccount = () =>
  Account.create(
    Uuid.generate(),
    Email.create('test@test.com'),
    Username.create('john'),
    Birthdate.create(new Date('1990-01-01')),
    Gender.create(GenderType.MALE),
    Role.create(RoleType.USER),
    PasswordHash.create(
      '$2a$10$8K1p/a06vNl1yX7N8lJkAeI6QYfS9W2n4Xk5m6p7q8r9s0t1u2v3w',
    ),
    new Date(),
  );

describe('Account', () => {
  describe('create', () => {
    it('should create a valid account', () => {
      const account = makeAccount();
      expect(account).toBeDefined();
    });

    it('should emit AccountCreated event when created', () => {
      const account = makeAccount();
      const events = account.pullDomainEvents();
      expect(events[0]).toBeInstanceOf(AccountCreated);
    });

    it('should return correct primitives', () => {
      const account = makeAccount();
      const primitives = account.toPrimitives();

      expect(primitives.email).toBe('test@test.com');
      expect(primitives.username).toBe('john');
      expect(primitives.gender).toBe(GenderType.MALE);
      expect(primitives.role).toBe(RoleType.USER);
    });
  });

  describe('changeEmail', () => {
    it('should change email correctly', () => {
      const account = makeAccount();
      account.changeEmail(Email.create('new@test.com'));
      expect(account.toPrimitives().email).toBe('new@test.com');
    });
  });

  describe('changePassword', () => {
    it('should change password correctly', () => {
      const account = makeAccount();
      account.changePassword(
        PasswordHash.create(
          '$2a$10$8K1p/a06vNl1yX7N8lJkAeI6QYfS9W2n4Xk5m6p7q8r9s0t1u2v3w',
        ),
      );
      expect(account.toPrimitives().password).toBe(
        '$2a$10$8K1p/a06vNl1yX7N8lJkAeI6QYfS9W2n4Xk5m6p7q8r9s0t1u2v3w',
      );
    });
  });

  describe('changeDetails', () => {
    it('should change username and gender correctly', () => {
      const account = makeAccount();
      account.changeDetails(
        Username.create('jane'),
        Gender.create(GenderType.FEMALE),
      );

      const primitives = account.toPrimitives();
      expect(primitives.username).toBe('jane');
      expect(primitives.gender).toBe(GenderType.FEMALE);
    });
  });

  describe('reconstitute', () => {
    it('should reconstitute without emitting events', () => {
      const account = Account.reconstitute(
        Uuid.generate(),
        Email.create('test@test.com'),
        Username.create('john'),
        Birthdate.create(new Date('1990-01-01')),
        Gender.create(GenderType.FEMALE),
        Role.create(RoleType.USER),
        PasswordHash.create(
          '$2a$10$8K1p/a06vNl1yX7N8lJkAeI6QYfS9W2n4Xk5m6p7q8r9s0t1u2v3w',
        ),
        new Date(),
      );

      const events = account.pullDomainEvents();
      expect(events).toHaveLength(0);
    });
  });
});
