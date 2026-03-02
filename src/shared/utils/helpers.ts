import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

const SALT_ROUNDS = 10;

export class PasswordHandler {
  static async hashPassword(password: string): Promise<string> {
    return bcryptjs.hash(password, SALT_ROUNDS);
  }

  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcryptjs.compare(password, hash);
  }
}

export class JwtHandler {
  static generateToken(payload: any, expiresIn: string = '24h'): string {
    const secret = process.env.JWT_SECRET || 'secret-key';
    return jwt.sign(payload, secret, { expiresIn });
  }

  static verifyToken(token: string): any {
    const secret = process.env.JWT_SECRET || 'secret-key';
    try {
      return jwt.verify(token, secret);
    } catch (error) {
      return null;
    }
  }

  static decodeToken(token: string): any {
    return jwt.decode(token);
  }
}

export class ResponseFormatter {
  static success(data: any, message: string = 'Success', statusCode: number = 200) {
    return {
      success: true,
      statusCode,
      message,
      data,
    };
  }

  static error(message: string, statusCode: number = 500, code: string = 'ERROR', data?: any) {
    return {
      success: false,
      statusCode,
      message,
      code,
      data,
    };
  }
}

export class Validator {
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static isStrongPassword(password: string): boolean {
    return password.length >= 8;
  }

  static isValidUUID(uuid: string): boolean {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
  }
}
