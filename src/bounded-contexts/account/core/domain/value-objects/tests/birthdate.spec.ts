import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';
import { Birthdate } from '../birthdate';

describe('Birthdate', () => {
  describe('create', () => {
    it('should create a valid birthdate', () => {
      const birthdate = Birthdate.create(new Date('1990-01-01'));
      expect(birthdate).toBeDefined();
    });

    it('should return correct primitive', () => {
      const date = new Date('1990-01-01');
      const birthdate = Birthdate.create(date);
      expect(birthdate.toPrimitive()).toEqual(date);
    });

    it('should throw InvalidFormatException when date is invalid', () => {
      expect(() => Birthdate.create(new Date('invalid-date'))).toThrow(
        InvalidFormatException,
      );
    });

    it('should throw InvalidFormatException when year is before 1900', () => {
      expect(() => Birthdate.create(new Date('1899-01-01'))).toThrow(
        InvalidFormatException,
      );
    });
  });

  describe('fromString', () => {
    it('should create birthdate from string date', () => {
      const birthdate = Birthdate.fromString(new Date('2000-06-15'));
      expect(birthdate).toBeDefined();
    });

    it('should return correct primitive', () => {
      const date = new Date('2000-06-15');
      const birthdate = Birthdate.fromString(date);
      expect(birthdate.toPrimitive()).toEqual(date);
    });
  });
});
