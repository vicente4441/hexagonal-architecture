import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';
import { Email } from '../email';

describe('Email', () => {
  describe('create', () => {
    it('should create a valid email', () => {
      const email = Email.create('test@test.com');
      expect(email).toBeDefined();
    });

    it('should return correct string value', () => {
      const email = Email.create('test@test.com');
      expect(email.toString()).toBe('test@test.com');
    });

    it('should throw InvalidFormatException when email has no @', () => {
      expect(() => Email.create('testtest.com')).toThrow(
        InvalidFormatException,
      );
    });

    it('should throw InvalidFormatException when email has no domain', () => {
      expect(() => Email.create('test@')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when email has no extension', () => {
      expect(() => Email.create('test@test')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when email is empty', () => {
      expect(() => Email.create('')).toThrow(InvalidFormatException);
    });
  });

  describe('fromString', () => {
    it('should create email from string', () => {
      const email = Email.fromString('user@domain.com');
      expect(email).toBeDefined();
    });

    it('should return correct string value', () => {
      const email = Email.fromString('user@domain.com');
      expect(email.toString()).toBe('user@domain.com');
    });

    it('should throw InvalidFormatException when email is invalid', () => {
      expect(() => Email.fromString('invalid')).toThrow(InvalidFormatException);
    });
  });
});
