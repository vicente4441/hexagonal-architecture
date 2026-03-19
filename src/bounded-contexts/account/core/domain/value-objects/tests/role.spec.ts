import { RoleType } from 'src/bounded-contexts/shared/constants';
import { Role } from '../role';
import { InvalidFormatException } from 'src/bounded-contexts/shared/domain/exceptions/invalid-format-exception';

describe('Role', () => {
  describe('create', () => {
    it('should create a valid admin role', () => {
      const role = Role.create(RoleType.ADMIN);
      expect(role).toBeDefined();
    });

    it('should create a valid user role', () => {
      const role = Role.create(RoleType.USER);
      expect(role).toBeDefined();
    });

    it('should return correct string value', () => {
      const role = Role.create(RoleType.ADMIN);
      expect(role.toString()).toBe(RoleType.ADMIN);
    });

    it('should throw InvalidFormatException when role is invalid', () => {
      expect(() => Role.create('SUPERADMIN')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when role is empty', () => {
      expect(() => Role.create('')).toThrow(InvalidFormatException);
    });

    it('should throw InvalidFormatException when role is lowercase', () => {
      expect(() => Role.create('admin')).toThrow(InvalidFormatException);
    });
  });

  describe('fromString', () => {
    it('should create role from string', () => {
      const role = Role.fromString(RoleType.USER);
      expect(role).toBeDefined();
    });

    it('should return correct string value', () => {
      const role = Role.fromString(RoleType.USER);
      expect(role.toString()).toBe(RoleType.USER);
    });

    it('should throw InvalidFormatException when role is invalid', () => {
      expect(() => Role.fromString('invalid')).toThrow(InvalidFormatException);
    });
  });
});
