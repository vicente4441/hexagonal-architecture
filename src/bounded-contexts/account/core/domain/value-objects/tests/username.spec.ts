import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';
import { Username } from '../username';

describe('Username', () => {
  describe('create', () => {
    it('should create a valid username', () => {
      const username = Username.create('john_doe');
      expect(username).toBeDefined();
    });

    it('should return correct string value', () => {
      const username = Username.create('john_doe');
      expect(username.toString()).toBe('john_doe');
    });

    it('should accept username with dots, dashes and underscores', () => {
      const username = Username.create('john.doe-123');
      expect(username).toBeDefined();
    });

    it('should throw InvalidFormatException when username is less than 3 characters', () => {
      expect(() => Username.create('ab')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when username is more than 20 characters', () => {
      expect(() => Username.create('a'.repeat(21))).toThrow(
        InvalidFormatException,
      );
    });

    it('should throw InvalidFormatException when username is empty', () => {
      expect(() => Username.create('')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when username has spaces', () => {
      expect(() => Username.create('john doe')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when username has special characters', () => {
      expect(() => Username.create('john@doe')).toThrow(InvalidFormatException);
    });
  });

  describe('fromString', () => {
    it('should create username from string', () => {
      const username = Username.fromString('john_doe');
      expect(username).toBeDefined();
    });

    it('should return correct string value', () => {
      const username = Username.fromString('john_doe');
      expect(username.toString()).toBe('john_doe');
    });

    it('should throw InvalidFormatException when username is invalid', () => {
      expect(() => Username.fromString('ab')).toThrow(InvalidFormatException);
    });
  });
});
