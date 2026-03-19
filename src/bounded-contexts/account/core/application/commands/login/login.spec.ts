import { LoginHandler } from './login.handler';
import { AccountReadRepository } from '../../ports/account-read.repository';
import { NotFoundException } from 'src/bounded-contexts/shared/domain/exceptions/not-found-exception';
import { InvalidCredentialsException } from '../../../domain/exceptions/invalid-credentials.exception';
import { JwtService } from '@nestjs/jwt';

jest.mock('bcrypt', () => ({
  compare: jest.fn(),
}));

import * as bcrypt from 'bcrypt';
import { GenderType, RoleType } from 'src/bounded-contexts/shared/constants';
import { LoginCommand } from './login.command';

const mockQuery = new LoginCommand('test@test.com', 'Test123!');

const mockAccount = {
  id: 'uuid-123',
  username: 'john_doe',
  role: RoleType.USER,
  password: 'hashed_password',
  birthdate: new Date('1990-01-01'),
  gender: GenderType.FEMALE,
  createdAt: new Date(),
  email: 'hola@hotmail.com',
};

describe('LoginHandler', () => {
  let handler: LoginHandler;
  let accountReadRepository: jest.Mocked<AccountReadRepository>;
  let jwtService: jest.Mocked<JwtService>;

  beforeEach(() => {
    accountReadRepository = {
      existsByEmail: jest.fn(),
      getMe: jest.fn(),
      getMeToLogin: jest.fn(),
    } as unknown as jest.Mocked<AccountReadRepository>;

    jwtService = {
      sign: jest.fn().mockReturnValue('mocked_token'),
    } as unknown as jest.Mocked<JwtService>;

    handler = new LoginHandler(accountReadRepository, jwtService);
  });

  describe('execute', () => {
    it('should return access token when credentials are valid', async () => {
      accountReadRepository.getMeToLogin.mockResolvedValue(mockAccount);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await handler.execute(mockQuery);

      expect(result).toEqual({ access_token: 'mocked_token' });
      expect(jwtService.sign).toHaveBeenCalledWith(
        expect.objectContaining({
          sub: mockAccount.id,
          username: mockAccount.username,
          role: mockAccount.role,
        }),
      );
    });

    it('should throw NotFoundException when account does not exist', async () => {
      accountReadRepository.getMeToLogin.mockResolvedValue(null);

      await expect(handler.execute(mockQuery)).rejects.toThrow(
        NotFoundException,
      );
      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw InvalidCredentialsException when password is incorrect', async () => {
      accountReadRepository.getMeToLogin.mockResolvedValue(mockAccount);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(handler.execute(mockQuery)).rejects.toThrow(
        InvalidCredentialsException,
      );
      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should query repository with correct email', async () => {
      accountReadRepository.getMeToLogin.mockResolvedValue(mockAccount);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      await handler.execute(mockQuery);

      expect(accountReadRepository.getMeToLogin).toHaveBeenCalledWith(
        mockQuery.email,
      );
    });
  });
});
