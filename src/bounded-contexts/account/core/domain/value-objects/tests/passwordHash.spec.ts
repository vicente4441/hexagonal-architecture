import { RequiredFieldException } from 'src/bounded-contexts/shared/domain/exceptions/required-field-exception';
import { PasswordHash } from '../passwordHash';
import { PasswordHashRequiredException } from '../../exceptions/password-hash-required.exception';

const validHash =
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

describe('PasswordHash', () => {
  describe('create', () => {
    it('should create a valid password hash', () => {
      const hash = PasswordHash.create(validHash);
      expect(hash).toBeDefined();
    });

    it('should return correct string value', () => {
      const hash = PasswordHash.create(validHash);
      expect(hash.toString()).toBe(validHash);
    });

    it('should throw RequiredFieldException when hash is empty', () => {
      expect(() => PasswordHash.create('')).toThrow(RequiredFieldException);
    });

    it('should throw PasswordHashRequiredException when hash is plain text', () => {
      expect(() => PasswordHash.create('plainpassword')).toThrow(
        PasswordHashRequiredException,
      );
    });

    it('should throw PasswordHashRequiredException when hash has invalid prefix', () => {
      expect(() =>
        PasswordHash.create(
          '$3a$10$abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ12',
        ),
      ).toThrow(PasswordHashRequiredException);
    });

    it('should throw PasswordHashRequiredException when hash is too short', () => {
      expect(() => PasswordHash.create('$2a$10$short')).toThrow(
        PasswordHashRequiredException,
      );
    });
  });

  describe('fromString', () => {
    it('should create password hash from string', () => {
      const hash = PasswordHash.fromString(validHash);
      expect(hash).toBeDefined();
    });

    it('should return correct string value', () => {
      const hash = PasswordHash.fromString(validHash);
      expect(hash.toString()).toBe(validHash);
    });

    it('should throw RequiredFieldException when hash is empty', () => {
      expect(() => PasswordHash.fromString('')).toThrow(RequiredFieldException);
    });

    it('should throw PasswordHashRequiredException when hash is invalid', () => {
      expect(() => PasswordHash.fromString('invalid')).toThrow(
        PasswordHashRequiredException,
      );
    });
  });
});
