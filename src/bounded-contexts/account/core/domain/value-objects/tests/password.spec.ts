import { RequiredFieldException } from 'src/bounded-contexts/shared/domain/exceptions/required-field-exception';
import { Password } from '../password';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

describe('Password', () => {
  describe('create', () => {
    it('should create a valid password', () => {
      const password = Password.create('Test123!');
      expect(password).toBeDefined();
    });

    it('should return correct string value', () => {
      const password = Password.create('Test123!');
      expect(password.toString()).toBe('Test123!');
    });

    it('should throw RequiredFieldException when password is empty', () => {
      expect(() => Password.create('')).toThrow(RequiredFieldException);
    });

    it('should throw InvalidFormatException when password has no uppercase', () => {
      expect(() => Password.create('test123!')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when password has no lowercase', () => {
      expect(() => Password.create('TEST123!')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when password has no number', () => {
      expect(() => Password.create('TestTest!')).toThrow(
        InvalidFormatException,
      );
    });

    it('should throw InvalidFormatException when password has no special character', () => {
      expect(() => Password.create('Test1234')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when password is less than 8 characters', () => {
      expect(() => Password.create('Te1!')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when password has spaces', () => {
      expect(() => Password.create('Test 123!')).toThrow(
        InvalidFormatException,
      );
    });
  });
});
