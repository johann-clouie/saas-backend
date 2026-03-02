import { Validator, PasswordHandler, JwtHandler } from '../../../src/shared/utils/helpers';

describe('Validator utility', () => {
  describe('Email validation', () => {
    it('should validate correct email', () => {
      expect(Validator.isValidEmail('test@example.com')).toBe(true);
      expect(Validator.isValidEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('should reject invalid email', () => {
      expect(Validator.isValidEmail('invalid.email')).toBe(false);
      expect(Validator.isValidEmail('test@')).toBe(false);
      expect(Validator.isValidEmail('@example.com')).toBe(false);
    });
  });

  describe('Password validation', () => {
    it('should validate strong password', () => {
      expect(Validator.isStrongPassword('password123')).toBe(true);
      expect(Validator.isStrongPassword('SecurePass123!')).toBe(true);
    });

    it('should reject weak password', () => {
      expect(Validator.isStrongPassword('short')).toBe(false);
      expect(Validator.isStrongPassword('1234567')).toBe(false);
    });
  });

  describe('UUID validation', () => {
    it('should validate correct UUID', () => {
      expect(
        Validator.isValidUUID('123e4567-e89b-12d3-a456-426614174000')
      ).toBe(true);
    });

    it('should reject invalid UUID', () => {
      expect(Validator.isValidUUID('not-a-uuid')).toBe(false);
      expect(Validator.isValidUUID('123e4567-e89b-12d3-a456')).toBe(false);
    });
  });
});

describe('PasswordHandler utility', () => {
  describe('Password hashing', () => {
    it('should hash password', async () => {
      const password = 'testPassword123';
      const hash = await PasswordHandler.hashPassword(password);
      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(0);
    });

    it('should hash password consistently', async () => {
      const password = 'testPassword123';
      const hash1 = await PasswordHandler.hashPassword(password);
      const hash2 = await PasswordHandler.hashPassword(password);
      expect(hash1).not.toBe(hash2); // Bcrypt adds salt
    });
  });

  describe('Password comparison', () => {
    it('should verify correct password', async () => {
      const password = 'testPassword123';
      const hash = await PasswordHandler.hashPassword(password);
      const isValid = await PasswordHandler.comparePassword(password, hash);
      expect(isValid).toBe(true);
    });

    it('should reject incorrect password', async () => {
      const password = 'testPassword123';
      const hash = await PasswordHandler.hashPassword(password);
      const isValid = await PasswordHandler.comparePassword('wrongPassword', hash);
      expect(isValid).toBe(false);
    });
  });
});

describe('JwtHandler utility', () => {
  describe('Token generation', () => {
    it('should generate valid token', () => {
      const payload = { userId: 'test-id', email: 'test@example.com' };
      const token = JwtHandler.generateToken(payload);
      expect(token).toBeTruthy();
      expect(token.split('.').length).toBe(3); // JWT format
    });
  });

  describe('Token verification', () => {
    it('should verify valid token', () => {
      const payload = { userId: 'test-id', email: 'test@example.com' };
      const token = JwtHandler.generateToken(payload);
      const decoded = JwtHandler.verifyToken(token);
      expect(decoded).toBeTruthy();
      expect(decoded.userId).toBe('test-id');
    });

    it('should reject invalid token', () => {
      const decoded = JwtHandler.verifyToken('invalid.token.here');
      expect(decoded).toBeNull();
    });
  });

  describe('Token decoding', () => {
    it('should decode token without verification', () => {
      const payload = { userId: 'test-id', email: 'test@example.com' };
      const token = JwtHandler.generateToken(payload);
      const decoded = JwtHandler.decodeToken(token);
      expect(decoded.userId).toBe('test-id');
    });
  });
});
