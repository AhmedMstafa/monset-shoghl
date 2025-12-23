import { prisma, type Prisma } from '../prisma';
import { compare } from 'bcryptjs';
import { generateToken } from './auth.register.service';

export async function loginUser({
  email,
  phone,
  password,
}: {
  email?: string;
  phone?: string;
  password: string;
}) {
  if (!email && !phone) throw new Error('Email or phone is required');

  const conditions: Prisma.UserWhereInput[] = [];

  if (email) conditions.push({ email });
  if (phone) conditions.push({ phone });

  const user = await prisma.user.findFirst({
    where: {
      OR: conditions,
    },
  });

  if (!user) throw new Error('User not found');

  const passwordValid = await compare(password, user.password);
  if (!passwordValid) throw new Error('Invalid password');

  const token = generateToken(user.id, user.accountType);

  return { user, token };
}

export async function comparePasswords(plain: string, hashed: string) {
  return compare(plain, hashed);
}
