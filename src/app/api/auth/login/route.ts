import { NextResponse } from 'next/server';
import {
  getUserByEmail,
  comparePasswords,
  updateUserOnlineStatus,
} from '@/lib/services/user.service';
import { generateToken } from '@/lib/services/auth.register.service';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // جلب المستخدم من قاعدة البيانات
    const user = await getUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // تحقق من كلمة السر
    const isPasswordValid = await comparePasswords(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // حدث حالة الـ online و lastSeen
    await updateUserOnlineStatus(user.id, true);

    // توليد JWT
    const token = generateToken(user.id, user.accountType);

    // إرجاع التوكن مع بيانات المستخدم
    return NextResponse.json({ success: true, token, user });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Unknown error occurred' },
      { status: 500 }
    );
  }
}
