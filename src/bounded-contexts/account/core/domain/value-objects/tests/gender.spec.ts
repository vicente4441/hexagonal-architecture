import { GenderType } from 'src/bounded-contexts/shared/constants';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';
import { Gender } from '../gender';

describe('Gender', () => {
  describe('create', () => {
    it('should create a valid male gender', () => {
      const gender = Gender.create(GenderType.MALE);
      expect(gender).toBeDefined();
    });

    it('should create a valid female gender', () => {
      const gender = Gender.create(GenderType.FEMALE);
      expect(gender).toBeDefined();
    });

    it('should return correct string value', () => {
      const gender = Gender.create(GenderType.MALE);
      expect(gender.toString()).toBe(GenderType.MALE);
    });

    it('should throw InvalidFormatException when gender is invalid', () => {
      expect(() => Gender.create('invalid')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when gender is empty', () => {
      expect(() => Gender.create('')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when gender is lowercase', () => {
      expect(() => Gender.create('male')).toThrow(InvalidFormatException);
    });
  });

  describe('fromString', () => {
    it('should create gender from string', () => {
      const gender = Gender.fromString(GenderType.FEMALE);
      expect(gender).toBeDefined();
    });

    it('should return correct string value', () => {
      const gender = Gender.fromString(GenderType.FEMALE);
      expect(gender.toString()).toBe(GenderType.FEMALE);
    });

    it('should throw InvalidFormatException when gender is invalid', () => {
      expect(() => Gender.fromString('invalid')).toThrow(
        InvalidFormatException,
      );
    });
  });
});
