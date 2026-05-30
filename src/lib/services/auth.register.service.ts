import jwt, { SignOptions } from 'jsonwebtoken';
import { client } from '../prisma';
import { logger } from '../logger';

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN
  ? parseInt(process.env.JWT_EXPIRES_IN, 10)
  : 604800;

export interface TokenPayload {
  userId: number;
  accountType: client.AccountType;
  image?: string;
  iat?: number;
  exp?: number;
}

export function generateToken(
  userId: number,
  accountType: TokenPayload['accountType'],
): string {
  try {
    const signOptions: SignOptions = {
      expiresIn: JWT_EXPIRES_IN,
    };

    return jwt.sign({ userId, accountType }, JWT_SECRET, signOptions);
  } catch (error) {
    if (error instanceof Error) {
      logger.error('Token generation failed:', error.message);
    } else {
      logger.error('Unknown error during token generation');
    }
    throw new Error('Failed to generate token');
  }
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (error) {
    if (error instanceof Error) {
      logger.error('JWT verification failed:', error.message);
    } else {
      logger.error('Unknown error during JWT verification');
    }
    return null;
  }
}

export function checkRole(
  payload: TokenPayload | null,
  allowedRoles: TokenPayload['accountType'][],
): boolean {
  if (!payload) return false;
  return allowedRoles.includes(payload.accountType);
}
